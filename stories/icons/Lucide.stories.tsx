import type { ComponentType, SVGProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import * as LucideIcons from '../../src/components/LucideIcons';

const icons = Object.entries(LucideIcons) as [string, ComponentType<SVGProps<SVGSVGElement>>][];
const meta = {
  title: 'Icons/Lucide',
  parameters: {
    controls: { disable: true },
    docs: { description: { component: 'The Lucide icons that Wardo re-exports, with their original props. Import each one by name from `@wardo/design-system`.' } },
  },
} satisfies Meta;
export default meta;

export const Gallery: StoryObj = {
  render: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(8rem, 1fr))', gap: '1.5rem 1rem' }}>
    {icons.map(([name, Glyph]) => <div key={name} style={{ display: 'grid', justifyItems: 'center', gap: '.5rem', fontSize: '.75rem', textAlign: 'center', overflowWrap: 'anywhere' }}><Glyph aria-hidden="true" />{name}</div>)}
  </div>,
};
