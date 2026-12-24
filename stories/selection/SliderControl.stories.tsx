import type { Meta, StoryObj } from '@storybook/react-vite';
import { SliderControl } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Selection/SliderControl',
  component: SliderControl,
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: { ...componentDocs('SliderControl', 'One entry point for both slider types. `kind` picks Slider or RangeSlider and keeps the matching value type.'), controls: { disable: true } },
} satisfies Meta<typeof SliderControl>;
export default meta;
/** The props are a union, which Storybook cannot turn into one set of args. */
type Story = StoryObj;

export const Single: Story = { render: () => <SliderControl kind="single" label="Volume" defaultValue={40} /> };
export const Range: Story = { render: () => <SliderControl kind="range" label="Price range" defaultValue={[20, 80]} /> };
