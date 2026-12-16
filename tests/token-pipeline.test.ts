import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tokens, cssVar, modes } from '../tokens/build/ts/tokens';

const css = readFileSync(join(process.cwd(), 'tokens/build/css/wardo-tokens.css'), 'utf8');

describe('generated token pipeline', () => {
  it('keeps Figma code syntax names for CSS custom properties', () => {
    expect(cssVar.colorBackgroundDefault).toBe('var(--color-background-default)');
    expect(css).toMatch(/:root \{[^}]*--color-background-default: #f8f2ec;/);
  });

  it('resolves aliases through primitives for every theme', () => {
    expect(tokens.colorBackgroundDefault).toBe('#f8f2ec');
    expect(modes.colorTokens['wardo-dark'].colorBackgroundDefault).toBe('#161615');
    expect(css).toMatch(/\[data-wardo-theme="ocean-dark" i\] \{[^}]*--color-background-default: #15181e;/);
  });

  it('applies alias opacity from Figma', () => {
    expect(tokens.colorBorderDefault).toBe('#534e48a6');
  });

  it('exposes spacing in px and rem', () => {
    expect(tokens.layoutSpacingMd).toBe(16);
    expect(css).toContain('--layout-spacing-md: 1rem;');
  });

  it('cascades size modes into dependent control tokens', () => {
    const large = modes.size.l;
    expect(large.controlSizeMinHeight).toBeGreaterThan(tokens.controlSizeMinHeight);
  });

  it('keeps older markup working: uppercase sizes, Chonky/Hero and data-wardo-condition', () => {
    expect(css).toContain('[data-wardo-size="3xl" i], [data-wardo-size="chonky" i] {');
    expect(css).toContain('[data-wardo-shape="serious" i], [data-wardo-condition="serious" i] {');
    expect(css).toMatch(/\[data-wardo-shape="serious" i\][^{]*\{[^}]*--control-theme-radius: 0\.25rem;/);
  });

  it('derives readable web text colours per theme', () => {
    expect(css).toMatch(/\[data-wardo-theme="wardo-dark" i\] \{[^}]*--color-feedback-error-readable: #[0-9a-f]{6};/);
  });
});
