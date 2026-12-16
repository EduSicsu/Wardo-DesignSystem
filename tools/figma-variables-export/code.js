// Exports every published local variable collection to the format of
// tokens/figma/variables.json. Run in the Wardo DS file, download the file,
// replace tokens/figma/variables.json, then run `npm run tokens`.
(async () => {
  const collections = (await figma.variables.getLocalVariableCollectionsAsync()).filter(c => !c.hiddenFromPublishing);
  const variables = await figma.variables.getLocalVariablesAsync();
  const byId = new Map(variables.map(v => [v.id, v]));
  const byte = n => Math.round(n * 255).toString(16).padStart(2, '0');
  const nameOf = async id => (byId.get(id) || (await figma.variables.getVariableByIdAsync(id)) || { name: `missing:${id}` }).name;
  const value = async x => {
    if (x && x.type === 'VARIABLE_ALIAS') return '@' + (await nameOf(x.id));
    // A color alias that carries its own opacity (0-100).
    if (x && typeof x === 'object' && x.color && x.color.type === 'VARIABLE_ALIAS') return { '@': await nameOf(x.color.id), opacity: x.opacity };
    if (x && typeof x === 'object' && 'r' in x) return '#' + byte(x.r) + byte(x.g) + byte(x.b) + (x.a !== undefined && x.a < 0.999 ? byte(x.a) : '');
    return x;
  };
  const rows = [];
  for (const c of collections) {
    for (const id of c.variableIds) {
      const v = byId.get(id);
      const values = [];
      for (const m of c.modes) values.push(await value(v.valuesByMode[m.modeId]));
      rows.push({ c: c.name, n: v.name, t: v.resolvedType, v: values, cs: v.codeSyntax, s: v.scopes, d: v.description });
    }
  }
  const order = new Map(collections.map((c, i) => [c.name, i]));
  rows.sort((a, b) => order.get(a.c) - order.get(b.c) || (a.n < b.n ? -1 : a.n > b.n ? 1 : 0));
  const data = {
    source: { file: figma.fileKey || 'rkJclvwYpmw9ja5vUwkl3P', name: figma.root.name, exported: new Date().toISOString().slice(0, 10) },
    collections: collections.map(c => ({ name: c.name, modes: c.modes.map(m => m.name), default: c.modes.find(m => m.modeId === c.defaultModeId).name })),
    variables: rows,
  };
  figma.showUI(__html__, { width: 360, height: 180 });
  figma.ui.postMessage({ json: JSON.stringify(data, null, 1), count: rows.length, collections: collections.length });
  figma.ui.onmessage = msg => { if (msg === 'close') figma.closePlugin(); };
})().catch(error => figma.closePlugin(`Export failed: ${error.message}`));
