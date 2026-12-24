import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { RangeSlider } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Selection/RangeSlider',
  component: RangeSlider,
  args: { label: 'Price range', defaultValue: [20, 80], min: 0, max: 100, onValueChange: fn() },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('RangeSlider', 'Picks a lower and an upper value. Neither can pass the other.'),
} satisfies Meta<typeof RangeSlider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Disabled: Story = { args: { disabled: true } };
