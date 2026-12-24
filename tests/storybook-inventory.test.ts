import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import * as library from '../src';
import * as lucide from '../src/components/LucideIcons';
import registry from '../coverage/registry.json';
import { inventory } from '../stories/support/counterparts';

const read = (directory: string, extension: string) => readdirSync(directory, { recursive: true, encoding: 'utf8' })
  .filter(file => file.endsWith(extension)).map(file => readFileSync(join(directory, file), 'utf8')).join('\n');
const listed = Object.assign({}, ...Object.values(inventory)) as (typeof inventory)[string];
/** DisclosurePanel is a second export name for Accordion. */
const aliases = ['DisclosurePanel'];
const components = Object.keys(library).filter(name => /^[A-Z]/.test(name) && !(name in lucide) && !aliases.includes(name));

describe('Storybook inventory', () => {
  it('lists every exported component, and nothing else', () => {
    expect(Object.keys(listed).sort()).toEqual([...components].sort());
  });
  it('uses every exported component in a story', () => {
    const stories = read('stories', '.stories.tsx');
    expect(components.filter(name => !new RegExp(`<${name}\\b|component: ${name}\\b|\\b${name}\\(\\{`).test(stories))).toEqual([]);
  });
  it('points at Figma nodes that the coverage registry maps to the same component', () => {
    const wrong = Object.entries(listed).filter(([name, { figma }]) => figma && !registry.entries.some(entry => entry.nodeId === figma && (entry.implementation as { symbol?: string }).symbol === name));
    expect(wrong).toEqual([]);
  });
  it('names native sources that exist', () => {
    const swift = read('native/apple/Sources', '.swift');
    const kotlin = read('native/android', '.kt');
    const missing = Object.values(listed).flatMap(({ swiftUI, compose }) => [
      ...(swiftUI && !new RegExp(`struct ${swiftUI}\\b`).test(swift) ? [swiftUI] : []),
      ...(compose && !new RegExp(`fun (<[^>]*> )?${compose}\\(`).test(kotlin) ? [compose] : []),
    ]);
    expect(missing).toEqual([]);
  });
});
