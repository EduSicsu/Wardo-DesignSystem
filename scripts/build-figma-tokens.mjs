// Writes src/styles/tokens-figma.css: a CSS custom property for every Figma variable that tokens.css does not declare yet,
// read from the captured Figma snapshot (src/styles/figma-vars.snapshot.json). npm run tokens then puts this file into
// styles.css after tokens.css.
//
// Names: a Figma path becomes --path-with-dashes, a trailing /default or /color is dropped, and color/semantic/x is
// --color-x, the way tokens.css already names the colour tokens (color/semantic/background/default →
// --color-background-default). Colour primitives are not written: tokens that alias one keep its value.
// Values: an alias to a variable that is declared (here or in tokens.css) and holds the same value is written as var(--that-variable); any
// other value is written as Figma resolves it. Strings are written unquoted, as Figma holds them; booleans are written as true / false.
// Modes: single-mode collections go in :root. Color Tokens go in the theme blocks tokens.css uses
// ([data-wardo-theme="…"], Wardo Light also in :root). Every other mode collection gets one data attribute of its own,
// [data-wardo-<collection>="<mode>"], with its first mode also in :root; Size and Shape reuse the attributes tokens.css
// already has (data-wardo-size with the mode's name, data-wardo-condition).
import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const snap = JSON.parse(await readFile(new URL('src/styles/figma-vars.snapshot.json', root), 'utf8'));
const existingCss = await readFile(new URL('src/styles/tokens.css', root), 'utf8');
const declared = new Set([...existingCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const seg = (s) => String(s).replace(/^[^A-Za-z0-9_-]+|[^A-Za-z0-9_-]+$/g, '').replace(/[^A-Za-z0-9_-]+/g, '-');
// Colour tokens drop a trailing /default or /color (kept for color/semantic/…/default, as tokens.css keeps it); sizes,
// type and the rest keep every segment, as the engine reads them (size/control/default → --size-control-default).
export function varName(token, colour = /^color\//.test(token)) {
  let segs = token.replace(/^color\/semantic\//, 'color/').split('/');
  if (colour && !(token.startsWith('color/semantic/') && token.endsWith('/default'))) while (segs.length > 1 && ['color', 'default'].includes(segs.at(-1))) segs.pop();
  segs = segs.map((s) => (s === 'iconText' ? 'text' : s)).map(seg).filter(Boolean);
  return '--' + segs.join('-');
}

const tokens = snap.figmaTokens.tokens.filter((t) => t.name && t.collection && t.collection !== 'Color primitives');
const byName = new Map(snap.figmaTokens.tokens.map((t) => [t.name, t]));
const themeModes = ['Wardo Light', 'Wardo Dark', 'Ocean Light', 'Ocean Dark', 'Orchid Light', 'Orchid Dark', 'Ember Light', 'Ember Dark', 'Cloud Light', 'Cloud Dark'];
const mv = snap.modeVariants ?? {};

// What Figma resolves a token to in one mode, as the engine's snapshot keeps it.
function resolved(t, mode) {
  const coll = mv[t.collection];
  if (coll) { const m = coll.modes.find((x) => x.name === mode); const v = coll.vars[t.name]?.values?.[m?.snapshotKey]; if (v != null) return v; }
  if (t.collection === 'Color Tokens') { const key = slug(mode); const v = snap.color?.[key]?.[t.name]; if (v != null) return typeof v === 'object' ? v.value : v; }
  if (snap.sizing?.[t.name] != null) return snap.sizing[t.name];
  if (snap.motion?.[t.name] != null) return snap.motion[t.name];
  return t.values?.[mode];
}
const literal = (t, v) => {
  if (v == null) return null;
  if (t.kind === 'STRING') return String(v);   // unquoted, as Figma holds it (Android XR, Geologica)
  if (t.kind === 'BOOLEAN') return String(v === true || v === 'true');
  return String(v);
};

const out = new Set(tokens.map((t) => varName(t.name)).filter((n) => !declared.has(n)));
const known = (n) => declared.has(n) || out.has(n);
const value = (t, mode) => {
  const a = t.aliases?.[mode];
  const own = literal(t, resolved(t, mode));
  // An alias stays a var() only when its target holds the same value in CSS terms: visual/opacity/0 aliases
  // scale/value/0, which is 0px as a size, so the opacity is written as its own 0.
  const tgt = a && byName.get(a);
  if (tgt && known(varName(a)) && varName(a) !== varName(t.name)) {
    const tm = Object.keys(tgt.values ?? {}).length > 1 ? mode : Object.keys(tgt.values ?? {})[0];
    if (literal(tgt, resolved(tgt, tm)) === own) return `var(${varName(a)})`;
  }
  return own;
};

const blocks = new Map();   // selector → lines
const add = (sel, line) => { if (!blocks.has(sel)) blocks.set(sel, []); blocks.get(sel).push(line); };
const skipped = [];
const written = new Set();
for (const t of tokens) {
  const n = varName(t.name);
  if (declared.has(n) || written.has(n)) continue;
  written.add(n);
  const modes = Object.keys(t.values ?? {});
  if (t.collection === 'Color Tokens' && Object.keys(t.values ?? {}).length > 1) {
    for (const m of themeModes) { const v = value(t, m); if (v == null) { skipped.push(`${t.name} (${m})`); continue; } add(`${m === 'Wardo Light' ? ':root, ' : ''}[data-wardo-theme="${slug(m)}"]`, `  ${n}: ${v};`); }
  } else if (modes.length > 1) {
    const coll = mv[t.collection];
    const attr = t.collection === 'Size' ? 'size' : t.collection === 'Shape' ? 'condition' : slug(t.collection);
    modes.forEach((m, i) => {
      const v = value(t, m); if (v == null) { skipped.push(`${t.name} (${m})`); return; }
      const key = t.collection === 'Size' ? m : coll?.modes.find((x) => x.name === m)?.snapshotKey ?? slug(m);
      add(`${i === 0 ? ':root, ' : ''}[data-wardo-${attr}="${key}"]`, `  ${n}: ${v};`);
    });
  } else {
    const v = value(t, modes[0]); if (v == null) { skipped.push(t.name); continue; }
    add(':root', `  ${n}: ${v};`);
  }
}

let css = '/* Generated from the Figma capture (src/styles/figma-vars.snapshot.json) by scripts/build-figma-tokens.mjs.\n   Every Figma variable tokens.css does not declare. Do not edit: capture Figma again and run npm run tokens:figma. */\n';
for (const [sel, lines] of blocks) css += `${sel} {\n${lines.join('\n')}\n}\n`;
await writeFile(new URL('src/styles/tokens-figma.css', root), css);
console.log(`Wrote ${written.size} variables in ${blocks.size} blocks to src/styles/tokens-figma.css${skipped.length ? `; no value for ${skipped.length}: ${skipped.slice(0, 8).join(', ')}` : ''}.`);
