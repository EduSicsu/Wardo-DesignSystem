import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as phosphor from '@phosphor-icons/react';
import { expect, it } from 'vitest';
import * as icons from '../src/components/PhosphorIcons';
import type { WardoIconProps } from '../src/components/PhosphorIcons';
import manifest from '../coverage/phosphor-icons.json';

const pascal = (name: string) => name.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join('');
const render = (component: ComponentType<WardoIconProps>, props: WardoIconProps = {}) => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(createElement(component, props));
  return host.querySelector('svg');
};

it('maps every Figma icon master to a Phosphor glyph and renders it at 24 points', () => {
  const exports = icons as unknown as Record<string, ComponentType<WardoIconProps>>;
  const glyphs = phosphor as unknown as Record<string, ComponentType<WardoIconProps>>;
  expect(manifest.icons).toHaveLength(153);
  for (const record of manifest.icons) {
    expect(['exact', 'close', 'substitute'], record.symbol).toContain(record.match);
    const glyph = glyphs[pascal(record.phosphor)];
    expect(glyph, `${record.symbol} -> ${record.phosphor}`).toBeDefined();
    const svg = render(exports[record.symbol], { 'aria-hidden': true });
    expect(svg, record.symbol).not.toBeNull();
    expect(svg).toHaveAttribute('width', '24');
    expect(svg).toHaveAttribute('height', '24');
    expect(svg).toHaveAttribute('viewBox', '0 0 256 256');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg?.innerHTML, record.symbol).toBe(render(glyph, { size: 24 })?.innerHTML);
  }
});

it('passes size, colour, weight and accessible naming through to Phosphor', () => {
  const svg = render(icons.Balloon, { size: 48, color: '#123456', weight: 'bold', role: 'img', 'aria-label': 'Celebration' });
  expect(svg).toHaveAttribute('width', '48');
  expect(svg).toHaveAttribute('height', '48');
  expect(svg).toHaveAttribute('fill', '#123456');
  expect(svg).toHaveAttribute('role', 'img');
  expect(svg).toHaveAttribute('aria-label', 'Celebration');
  expect(svg?.innerHTML).toBe(render(phosphor.Balloon, { size: 48, weight: 'bold' })?.innerHTML);
});
