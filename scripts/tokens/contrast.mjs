// WCAG contrast check for declared color pairs in every theme.
// Known failures live in tokens/contrast-baseline.json; a new failure fails the check.
// Usage: node scripts/tokens/contrast.mjs [--update-baseline]
import { writeFile } from 'node:fs/promises';
import { paths, readJson, contrast, over } from './shared.mjs';
import { loadTokens } from './model.mjs';

const C = name => `color.semantic.${name.replace(/\//g, '.')}`;
// [foreground, background, minimum ratio, rule]
const PAIRS = [
  ...['text/primary', 'text/secondary', 'text/tertiary', 'text/link', 'text/brand'].flatMap(fg =>
    ['background/default', 'background/raised'].map(bg => [fg, bg, 4.5, 'WCAG 1.4.3 text'])),
  ['action/primary-foreground', 'action/primary', 4.5, 'WCAG 1.4.3 text'],
  ['action/secondary-foreground', 'action/secondary', 4.5, 'WCAG 1.4.3 text'],
  ['action/neutral-foreground', 'action/neutral', 4.5, 'WCAG 1.4.3 text'],
  ['text/on-brand', 'background/brand', 4.5, 'WCAG 1.4.3 text'],
  ['text/on-inverse', 'background/inverse', 4.5, 'WCAG 1.4.3 text'],
  ...['success', 'warning', 'error', 'info'].map(tone => [`feedback/${tone}-foreground`, `feedback/${tone}-background`, 4.5, 'WCAG 1.4.3 text']),
  ...['background/default', 'background/raised'].map(bg => ['border/default', bg, 3, 'WCAG 1.4.11 non-text']),
  ['border/focus', 'background/default', 3, 'WCAG 1.4.11 non-text'],
];

const { collections, resolve } = await loadTokens();
const themes = collections.find(c => c.name === 'Color Tokens');
const results = [];
for (const mode of themes.modes) {
  const values = resolve({ 'Color Tokens': mode });
  for (const [fg, bg, min, rule] of PAIRS) {
    const back = values.get(C(bg));
    const opaqueBack = back.length === 9 ? over(back, values.get(C('background/default'))) : back;
    const front = values.get(C(fg));
    const ratio = contrast(front.length === 9 ? over(front, opaqueBack) : front, opaqueBack);
    results.push({ id: `${mode} · ${fg} on ${bg}`, ratio: Math.round(ratio * 100) / 100, min, rule, pass: ratio >= min });
  }
}
const failures = results.filter(r => !r.pass);

if (process.argv.includes('--update-baseline')) {
  await writeFile(paths.baseline, JSON.stringify({
    $description: 'Known contrast failures in the Figma tokens. Fix them in Figma, then run npm run tokens:contrast -- --update-baseline. New failures fail CI.',
    failures: failures.map(({ id, ratio, min }) => ({ id, ratio, min })),
  }, null, 2) + '\n');
  console.log(`Baseline updated: ${failures.length} known failures of ${results.length} checks.`);
} else {
  const known = new Set((await readJson(paths.baseline)).failures.map(f => f.id));
  const fresh = failures.filter(f => !known.has(f.id));
  const fixed = [...known].filter(id => !failures.some(f => f.id === id));
  console.log(`Contrast: ${results.length - failures.length}/${results.length} pairs pass across ${themes.modes.length} themes; ${failures.length} known failures.`);
  if (fixed.length) console.log(`Now passing (remove from baseline with --update-baseline):\n  ${fixed.join('\n  ')}`);
  if (fresh.length) {
    console.error(`New contrast failures:\n  ${fresh.map(f => `${f.id}: ${f.ratio}:1 < ${f.min}:1 (${f.rule})`).join('\n  ')}`);
    process.exit(1);
  }
}
