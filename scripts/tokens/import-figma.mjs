// Converts the raw Figma variable export (tokens/figma/variables.json) into
// W3C Design Tokens (DTCG 2025.10) files, one per Figma collection.
// Usage: node scripts/tokens/import-figma.mjs [--check]
import { join } from 'node:path';
import { paths, readJson, slug, writer, EXT, hexToRgba } from './shared.mjs';

const checkOnly = process.argv.includes('--check');
const raw = await readJson(paths.figma);
const byName = new Map(raw.variables.map(v => [v.n, v]));

/** Default-mode raw value of a variable, following aliases. */
function resolveRaw(name, seen = new Set()) {
  if (seen.has(name)) throw Error(`Alias cycle at ${name}`);
  seen.add(name);
  const v = byName.get(name);
  if (!v) throw Error(`Missing alias target ${name}`);
  const value = v.v[0];
  if (value && typeof value === 'object' && '@' in value) return resolveRaw(value['@'], seen);
  return typeof value === 'string' && value.startsWith('@') ? resolveRaw(value.slice(1), seen) : value;
}

const NUMBER_COLLECTIONS = new Set(['Base Scale', 'Layer', 'Aspect Ratio', 'Liquid Glass', 'Line Height', 'Letter Spacing', 'Opacity']);
const DIMENSION_SCOPES = new Set(['WIDTH_HEIGHT', 'GAP', 'CORNER_RADIUS', 'STROKE_FLOAT', 'FONT_SIZE', 'LINE_HEIGHT', 'LETTER_SPACING', 'PARAGRAPH_SPACING', 'PARAGRAPH_INDENT']);

/** Chooses a DTCG $type for a Figma variable. */
function typeOf(v) {
  if (v.t === 'COLOR') return 'color';
  if (v.t === 'BOOLEAN') return 'boolean';
  if (v.t === 'STRING') {
    if (v.s.includes('FONT_FAMILY') || /(^|\/)font-family(\/|$)/.test(v.n)) return 'fontFamily';
    if (/^cubic-bezier\(/.test(String(resolveRaw(v.n)))) return 'cubicBezier';
    return 'string';
  }
  if (v.c === 'Duration' || /^motion\/duration\//.test(v.n)) return 'duration';
  if (NUMBER_COLLECTIONS.has(v.c)) return 'number';
  if (v.s.includes('FONT_WEIGHT') && v.s.length === 1 || /font-weight/.test(v.n)) return 'fontWeight';
  if (v.s.includes('OPACITY') || v.s.includes('ALL_SCOPES')) return 'number';
  if (/(^|\/)(opacity|z-index|aspect-ratio)(\/|$)/.test(v.n)) return 'number';
  // Unitless line-height multipliers (for example 1.2) are numbers, pixel line heights are dimensions.
  if (v.s.includes('LINE_HEIGHT') && Math.abs(Number(resolveRaw(v.n))) < 4) return 'number';
  if (v.s.length === 0 || v.s.some(s => DIMENSION_SCOPES.has(s)) || v.s.includes('EFFECT_FLOAT')) return 'dimension';
  return 'number';
}

const ref = name => `{${name.split('/').join('.')}}`;

/** Converts a raw Figma value into a DTCG value of the given type. */
function convert(value, type) {
  if (typeof value === 'string' && value.startsWith('@')) return ref(value.slice(1));
  // Figma lets a color alias carry its own opacity (0-100). DTCG has no syntax for this,
  // so mode values keep the reference plus alpha; $value holds the resolved color.
  if (value && typeof value === 'object' && '@' in value) return { reference: ref(value['@']), alpha: value.opacity / 100 };
  switch (type) {
    case 'color': {
      const { r, g, b, a } = hexToRgba(value);
      const round = n => Math.round(n * 10000) / 10000;
      return { colorSpace: 'srgb', components: [round(r), round(g), round(b)], alpha: round(a), hex: value.slice(0, 7) };
    }
    case 'dimension': return { value: tidy(value), unit: 'px' };
    case 'duration': return { value: tidy(value), unit: 'ms' };
    case 'cubicBezier': return value.match(/-?[0-9.]+/g).map(Number);
    case 'fontWeight': case 'number': return tidy(value);
    default: return value;
  }
}
function withAlpha(hex, alpha) { const c = convert(hex, 'color'); return { ...c, alpha: Math.round(c.alpha * alpha * 10000) / 10000 }; }
// Figma stores 32-bit floats; trim float noise such as 0.10000000149.
const tidy = n => (typeof n === 'number' ? Number(n.toPrecision(7)) : n);

const out = writer(checkOnly);
const files = [];
for (const collection of raw.collections) {
  const tree = {};
  const vars = raw.variables.filter(v => v.c === collection.name);
  for (const v of vars) {
    const type = typeOf(v);
    const segments = v.n.split('/');
    let node = tree;
    for (const seg of segments.slice(0, -1)) {
      node[seg] ??= {};
      if ('$value' in node[seg]) throw Error(`Token ${v.n} nests under another token`);
      node = node[seg];
    }
    const leaf = segments.at(-1);
    if (node[leaf]) throw Error(`Duplicate or group/token clash at ${v.n}`);
    const modes = Object.fromEntries(collection.modes.map((m, i) => [m, convert(v.v[i], type)]));
    const codeSyntax = Object.keys(v.cs ?? {}).length ? v.cs : undefined;
    let value = modes[collection.default];
    if (value && typeof value === 'object' && 'reference' in value) value = withAlpha(resolveRaw(v.n), value.alpha);
    node[leaf] = {
      $type: type,
      $value: value,
      ...(v.d ? { $description: v.d } : {}),
      $extensions: { [EXT]: { collection: collection.name, ...(collection.modes.length > 1 ? { modes } : {}), scopes: v.s, ...(codeSyntax ? { codeSyntax } : {}) } },
    };
  }
  const doc = {
    $description: `Figma collection “${collection.name}” from ${raw.source.name}. Generated by scripts/tokens/import-figma.mjs; do not edit by hand.`,
    $extensions: { [EXT]: { collection: collection.name, modes: collection.modes, defaultMode: collection.default, fileKey: raw.source.file, exported: raw.source.exported } },
    ...tree,
  };
  const file = join(paths.dtcg, `${slug(collection.name)}.tokens.json`);
  files.push(file);
  await out.write(file, JSON.stringify(doc, null, 2) + '\n');
}

if (out.stale.length) { console.error(`DTCG files are stale. Run npm run tokens:import.\n  ${out.stale.join('\n  ')}`); process.exit(1); }
console.log(`${checkOnly ? 'Checked' : 'Wrote'} ${files.length} DTCG files from ${raw.variables.length} Figma variables.`);
