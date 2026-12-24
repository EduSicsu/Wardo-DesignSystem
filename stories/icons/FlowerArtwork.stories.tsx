import type { Meta, StoryObj } from '@storybook/react-vite';
import { FlowerArtwork, type FlowerVariant } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid } from '../support/layout';

const variants = Array.from({ length: 16 }, (_, index) => `flower_${index + 1}` as FlowerVariant);
const meta = {
  title: 'Icons/FlowerArtwork',
  component: FlowerArtwork,
  args: { variant: 'flower_1', alt: 'Flower' },
  argTypes: { variant: { control: 'select', options: variants } },
  decorators: [Story => <div style={{ padding: '1.5rem', background: 'var(--color-background-brand)', color: 'var(--color-text-on-brand)' }}><Story /></div>],
  parameters: componentDocs('FlowerArtwork', 'The sixteen Wardo flowers. They are white, so place them on a coloured surface. Leave `alt` empty when the flower is decoration.'),
} satisfies Meta<typeof FlowerArtwork>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Gallery: Story = { render: () => <Grid>{variants.map(variant => <div key={variant}><FlowerArtwork variant={variant} alt="" /><code>{variant}</code></div>)}</Grid> };
