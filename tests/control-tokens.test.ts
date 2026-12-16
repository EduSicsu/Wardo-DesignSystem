// @vitest-environment node
import { describe, expect, it } from 'vitest';
// @ts-expect-error build helper is intentionally plain JavaScript
import { generateControlTokens, controlTokensFromModel } from '../scripts/control-tokens.mjs';
// @ts-expect-error build helper is intentionally plain JavaScript
import { loadTokens } from '../scripts/tokens/model.mjs';

const tokens = controlTokensFromModel(await loadTokens());
describe('cross-platform control token source', () => {
  it('rejects non-finite or incomplete metric profiles before generating native code', () => {
    const invalid = structuredClone(tokens);
    invalid[0].modes.M = Infinity;
    expect(() => generateControlTokens(invalid)).toThrow('Invalid control token');
    const missing = structuredClone(tokens).filter((token: {name: string}) => token.name !== 'control/type/label/line-height');
    expect(() => generateControlTokens(missing)).toThrow('Invalid control token');
  });
  it('generates all eight profiles and preserves scalable native typography units', () => {
    const generated: [string, string][] = generateControlTokens(tokens);
    const swift = generated.find(([path]) => path.endsWith('.swift'))![1];
    const kotlin = generated.find(([path]) => path.endsWith('.kt'))![1];
    expect((swift.split('public struct')[0].match(/case .* = "/g) ?? []).length).toBe(8);
    expect(swift).toContain('case xxl = "2XL"');
    expect(swift).toContain('case xxxxl = "4XL"');
    expect(swift).toContain('public static let chonky = WardoSharedControlSize.xxxl');
    expect(kotlin).toContain('val Hero = XXXXL');
    expect(swift).toContain('self.minHeight = 48');
    expect(kotlin).toContain('48.dp, 8.dp, 16.sp,');
  });
});
