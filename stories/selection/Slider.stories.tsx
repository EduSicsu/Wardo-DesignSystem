import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Slider } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, sizeControl, sizes } from '../support/options';

const meta = {
  title: 'Selection/Slider',
  component: Slider,
  args: { label: 'Volume', min: 0, max: 100, defaultValue: 40, onChange: fn() },
  argTypes: { size: sizeControl, condition: conditionControl },
  parameters: componentDocs('Slider', 'Picks a value from a range where the exact number matters less than the feel.'),
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const Sizes: Story = { render: args => <Grid>{sizes.map(size => <Slider {...args} key={size} size={size} label={`Size ${size}`} />)}</Grid> };
export const Disabled: Story = { args: { disabled: true }, decorators: [Story => <Narrow><Story /></Narrow>] };
