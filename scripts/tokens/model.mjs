// Loads tokens/dtcg into a flat model and resolves references per mode selection.
import { paths, readJson, listJson, EXT, hexToRgba } from './shared.mjs';

/**
 * @returns {Promise<{tokens: any[] & {byKey: Map<string, any>}, collections: any[],
 *   resolve: (selection: Record<string,string>) => Map<string, any>, affectedBy: (name: string) => string[]}>}
 */
export async function loadTokens() {
  const tokens = [];
  const collections = [];
  for (const file of await listJson(paths.dtcg)) {
    const doc = await readJson(file);
    const meta = doc.$extensions[EXT];
    collections.push({ name: meta.collection, modes: meta.modes, default: meta.defaultMode });
    (function walk(node, path) {
      for (const [key, child] of Object.entries(node)) {
        if (key.startsWith('$') || !child || typeof child !== 'object') continue;
        if ('$value' in child) {
          const ext = child.$extensions?.[EXT] ?? {};
          tokens.push({
            key: [...path, key].join('.'), path: [...path, key], type: child.$type, value: child.$value,
            description: child.$description, collection: meta.collection, modes: ext.modes,
            scopes: ext.scopes, codeSyntax: ext.codeSyntax,
          });
        } else walk(child, [...path, key]);
      }
    })(doc, []);
  }
  // Stable order: collection file order, then name.
  tokens.byKey = new Map(tokens.map(t => [t.key, t]));
  const byCollection = new Map(collections.map(c => [c.name, c]));

  /** Raw (unresolved) value of a token for a given mode selection. */
  const rawValue = (t, selection) => {
    if (!t.modes) return t.value;
    const c = byCollection.get(t.collection);
    return t.modes[selection[c.name] ?? c.default];
  };

  /** Normalises a resolved DTCG value into a plain JS value. */
  const plain = (t, v) => {
    if (t.type === 'color') return v.hex ? v.hex.toLowerCase() + (v.alpha < 1 ? Math.round(v.alpha * 255).toString(16).padStart(2, '0') : '') : toHex(v);
    if (t.type === 'dimension' || t.type === 'duration') return typeof v === 'object' ? v.value : v;
    return v;
  };
  const isRef = v => typeof v === 'string' && /^\{[^}]+\}$/.test(v);

  function resolveToken(key, selection, cache, stack = []) {
    if (cache.has(key)) return cache.get(key);
    if (stack.includes(key)) throw Error(`Reference cycle: ${[...stack, key].join(' → ')}`);
    const t = tokens.byKey.get(key);
    if (!t) throw Error(`Unknown reference {${key}} (from ${stack.at(-1)})`);
    const raw = rawValue(t, selection);
    let value;
    if (isRef(raw)) value = resolveToken(raw.slice(1, -1), selection, cache, [...stack, key]);
    else if (raw && typeof raw === 'object' && 'reference' in raw) {
      const base = resolveToken(raw.reference.slice(1, -1), selection, cache, [...stack, key]);
      const { r, g, b, a } = hexToRgba(base);
      value = toHex({ components: [r, g, b], alpha: a * raw.alpha });
    } else value = plain(t, raw);
    cache.set(key, value);
    return value;
  }

  function resolve(selection) {
    const cache = new Map();
    for (const t of tokens) resolveToken(t.key, selection, cache);
    return new Map(tokens.map(t => [t.key, cache.get(t.key)]));
  }

  const defaults = resolve({});
  /** Token keys whose resolved value differs between any two modes of a collection. */
  function affectedBy(name) {
    const c = byCollection.get(name);
    const sets = c.modes.map(m => resolve({ [name]: m }));
    return tokens.filter(t => sets.some(s => JSON.stringify(s.get(t.key)) !== JSON.stringify(defaults.get(t.key)))).map(t => t.key);
  }

  return { tokens, collections, resolve, affectedBy };
}

function toHex({ components, alpha = 1 }) {
  const h = n => Math.round(Math.min(1, Math.max(0, n)) * 255).toString(16).padStart(2, '0');
  return `#${components.map(h).join('')}${alpha < 1 ? h(alpha) : ''}`;
}
