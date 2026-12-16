// Shared helpers for the Wardo token pipeline.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const paths = {
  figma: join(root, 'tokens/figma/variables.json'),
  dtcg: join(root, 'tokens/dtcg'),
  build: join(root, 'tokens/build'),
  baseline: join(root, 'tokens/contrast-baseline.json'),
};

export const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const camel = s => {
  const parts = String(s).split(/[^a-zA-Z0-9]+/).filter(Boolean);
  // Keep digit groups apart so 1-1 (1.1) and 11 stay distinct: 1_1 vs 11.
  const out = parts.reduce((acc, p, i) => {
    if (!i) return p[0].toLowerCase() + p.slice(1);
    return acc + (/[0-9]$/.test(acc) && /^[0-9]/.test(p) ? '_' : '') + p[0].toUpperCase() + p.slice(1);
  }, '');
  // Identifiers cannot start with a digit; a leading underscore would be private in Dart.
  return /^[0-9]/.test(out) ? `x${out}` : out;
};
export const pascal = s => { const c = camel(s); return c[0].toUpperCase() + c.slice(1); };

export const EXT = 'com.figma.variables';

export async function readJson(path) { return JSON.parse(await readFile(path, 'utf8')); }

/** Writes a file, or in check mode records that it would change. */
export function writer(checkOnly) {
  const stale = [];
  return {
    stale,
    async write(path, content) {
      let current;
      try { current = await readFile(path, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      if (current === content) return;
      if (checkOnly) { stale.push(path.replace(root + '/', '')); return; }
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, content);
    },
  };
}

export async function listJson(dir) {
  return (await readdir(dir)).filter(f => f.endsWith('.tokens.json')).sort().map(f => join(dir, f));
}

// Color helpers (sRGB hex <-> components, WCAG contrast).
export function hexToRgba(hex) {
  const h = hex.replace('#', '');
  const n = i => parseInt(h.slice(i, i + 2), 16) / 255;
  return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
}
const lin = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export function luminance(hex) { const { r, g, b } = hexToRgba(hex); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); }
export function contrast(a, b) { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
/** Composites a possibly translucent foreground over an opaque background. */
export function over(fg, bg) {
  const f = hexToRgba(fg), b = hexToRgba(bg);
  const mix = k => Math.round((f[k] * f.a + b[k] * (1 - f.a)) * 255).toString(16).padStart(2, '0');
  return `#${mix('r')}${mix('g')}${mix('b')}`;
}
