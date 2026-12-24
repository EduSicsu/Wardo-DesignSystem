import type { Meta, StoryObj } from '@storybook/react-vite';
import { Specimen, Stack } from '../support/layout';

const meta = {
  title: 'Foundations/Typography',
  parameters: {
    controls: { disable: true },
    docs: { description: { component: 'Geologica for headings and controls, Source Serif 4 for reading. The component package does not load fonts: Storybook loads them here, and your application must load them too.' } },
  },
} satisfies Meta;
export default meta;

export const Families: StoryObj = {
  render: () => <Stack>
    <Specimen label="--font-heading"><div style={{ font: '500 2.25rem/1.2 var(--font-heading)' }}>Shape what’s next.</div></Specimen>
    <Specimen label="--font-body"><div style={{ font: '400 2.25rem/1.25 var(--font-body)' }}>Useful by nature. Distinctive by design.</div></Specimen>
  </Stack>,
};
export const Weights: StoryObj = {
  render: () => <Stack>{(['light', 'regular', 'medium', 'semibold', 'bold', 'black'] as const).map(weight => <Specimen key={weight} label={`--typography-font-weight-${weight}`}>
    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: `var(--typography-font-weight-${weight})` as never }}>A shared foundation</div>
  </Specimen>)}</Stack>,
};
