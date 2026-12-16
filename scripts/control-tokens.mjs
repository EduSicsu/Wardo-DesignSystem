// Shared Wardo control metrics. Native system-control geometry remains platform owned.
export function generateControlTokens(tokens) {
  const get = (name, mode) => {
    const value = tokens.find(token => token.name === name)?.modes[mode];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) throw Error(`Invalid control token ${name}/${mode}`);
    return value;
  };
  const sizes = Object.keys(tokens.find(token => token.name === 'control/size/min-height')?.modes ?? {});
  if (!sizes.length) throw Error('Missing control sizes');
  const swiftNames = { XS: 'xs', S: 's', M: 'm', L: 'l', XL: 'xl', '2XL': 'xxl', '3XL': 'xxxl', '4XL': 'xxxxl' };
  const kotlinNames = { XS: 'XS', S: 'S', M: 'M', L: 'L', XL: 'XL', '2XL': 'XXL', '3XL': 'XXXL', '4XL': 'XXXXL' };
  const fields = { minHeight: 'control/size/min-height', contentSpacing: 'control/spacing/content', labelFontSize: 'control/type/label/font-size', labelLineHeight: 'control/type/label/line-height' };
  for (const size of sizes) if (!swiftNames[size]) throw Error(`Unknown control size ${size}`);
  let swift = '// Generated from tokens/dtcg by npm run tokens. Do not edit by hand.\nimport CoreGraphics\n\npublic enum WardoSharedControlSize: String, CaseIterable, Sendable {\n';
  for (const size of sizes) swift += `    case ${swiftNames[size]} = "${size}"\n`;
  if (sizes.includes('3XL') && sizes.includes('4XL')) swift += '    @available(*, deprecated, renamed: "xxxl", message: "Figma renamed Chonky to 3XL")\n    public static let chonky = WardoSharedControlSize.xxxl\n    @available(*, deprecated, renamed: "xxxxl", message: "Figma renamed Hero to 4XL")\n    public static let hero = WardoSharedControlSize.xxxxl\n';
  swift += '}\n\npublic struct WardoSharedControlMetrics: Sendable {\n';
  for (const field of Object.keys(fields)) swift += `    public let ${field}: CGFloat\n`;
  swift += '    public init(size: WardoSharedControlSize = .m) {\n        switch size {\n';
  for (const size of sizes) swift += `        case .${swiftNames[size]}: ${Object.entries(fields).map(([field, name]) => `self.${field} = ${get(name, size)}`).join('; ')}\n`;
  swift += '        }\n    }\n}\n';
  swift += '\npublic enum WardoSharedControlContent: Sendable {\n    case labelled, icon\n';
  for (const [field, token] of [['horizontalPadding', 'control/content/padding-x'], ['verticalPadding', 'control/content/padding-y']]) {
    swift += `    public var ${field}: CGFloat { switch self { case .labelled: ${get(token, 'Labelled')}; case .icon: ${get(token, 'Icon')} } }\n`;
  }
  swift += '}\n\npublic enum WardoSharedControlCondition: String, CaseIterable, Sendable {\n    case normal = "Normal", serious = "Serious", chonky = "Chonky"\n    public var cornerRadius: CGFloat {\n        switch self {\n';
  for (const mode of ['Normal', 'Serious', 'Chonky']) swift += `        case .${mode.toLowerCase()}: ${get('control/shape/radius', mode)}\n`;
  swift += '        }\n    }\n}\n';
  let kotlin = '// Generated from tokens/dtcg by npm run tokens. Do not edit by hand.\npackage com.wardo.designsystem\n\nimport androidx.compose.ui.unit.Dp\nimport androidx.compose.ui.unit.TextUnit\nimport androidx.compose.ui.unit.dp\nimport androidx.compose.ui.unit.sp\n\nenum class WardoSharedControlSize { '+sizes.map(size => kotlinNames[size]).join(', ')+(sizes.includes('3XL') && sizes.includes('4XL') ? ';\n    companion object {\n        @Deprecated("Figma renamed Chonky to 3XL", ReplaceWith("XXXL")) val Chonky = XXXL\n        @Deprecated("Figma renamed Hero to 4XL", ReplaceWith("XXXXL")) val Hero = XXXXL\n    }\n' : ' ')+'}\n\ndata class WardoSharedControlMetrics(\n';
  for (const field of Object.keys(fields)) kotlin += `    val ${field}: ${field.startsWith('label') ? 'TextUnit' : 'Dp'},\n`;
  kotlin += ')\n\nfun wardoControlMetrics(size: WardoSharedControlSize = WardoSharedControlSize.M): WardoSharedControlMetrics = when (size) {\n';
  for (const size of sizes) kotlin += `    WardoSharedControlSize.${kotlinNames[size]} -> WardoSharedControlMetrics(${Object.entries(fields).map(([field, name]) => `${get(name, size)}.${field.startsWith('label') ? 'sp' : 'dp'}`).join(', ')})\n`;
  kotlin += '}\n';
  kotlin += '\nenum class WardoSharedControlContent { Labelled, Icon }\n\ndata class WardoSharedControlPadding(val horizontal: Dp, val vertical: Dp)\n\nfun wardoControlPadding(content: WardoSharedControlContent): WardoSharedControlPadding = when (content) {\n';
  for (const mode of ['Labelled', 'Icon']) kotlin += `    WardoSharedControlContent.${mode} -> WardoSharedControlPadding(${get('control/content/padding-x', mode)}.dp, ${get('control/content/padding-y', mode)}.dp)\n`;
  kotlin += '}\n\nenum class WardoSharedControlCondition { Normal, Serious, Chonky }\n\nfun wardoControlRadius(condition: WardoSharedControlCondition): Dp = when (condition) {\n';
  for (const mode of ['Normal', 'Serious', 'Chonky']) kotlin += `    WardoSharedControlCondition.${mode} -> ${get('control/shape/radius', mode)}.dp\n`;
  kotlin += '}\n';
  return [
    ['../native/apple/Sources/WardoDesignSystem/ControlTokens.swift', swift],
    ['../native/android/src/main/kotlin/com/wardo/designsystem/ControlTokens.kt', kotlin],
  ];
}

/** Builds the control metric list used above from the DTCG model (scripts/tokens/model.mjs). */
export function controlTokensFromModel({ collections, resolve }) {
  const modesOf = name => {
    const c = collections.find(c => c.name === name);
    if (!c) throw Error(`Missing Figma collection ${name}`);
    return c.modes;
  };
  const list = [];
  const add = (name, collection) => {
    const modes = {};
    for (const mode of modesOf(collection)) modes[mode] = Number(Number(resolve({ [collection]: mode }).get(name.replaceAll('/', '.'))).toFixed(4));
    list.push({ name, modes });
  };
  for (const name of ['control/size/min-height', 'control/spacing/content', 'control/type/label/font-size', 'control/type/label/line-height']) add(name, 'Size');
  add('control/content/padding-x', 'Control content');
  add('control/content/padding-y', 'Control content');
  add('control/shape/radius', 'Shape');
  return list;
}
