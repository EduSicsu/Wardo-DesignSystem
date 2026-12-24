import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { SegmentSelection } from '../../src';
import { componentDocs } from '../support/counterparts';
import { disciplines, disciplinesWithDisabled } from '../support/options';

const meta = {
  title: 'Selection/SegmentSelection',
  component: SegmentSelection,
  args: { label: 'Disciplines', items: disciplines, value: ['design'], onValueChange: fn() },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <SegmentSelection {...args} value={value} onValueChange={next => { setValue(next); args.onValueChange?.(next); }} />;
  },
  parameters: componentDocs('SegmentSelection', 'Switches between a few options that are always visible. `multiple` allows more than one.'),
} satisfies Meta<typeof SegmentSelection>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Research'));
    await expect(args.onValueChange).toHaveBeenCalledWith(['research']);
  },
};
export const Multiple: Story = { args: { multiple: true, value: ['design', 'research'] } };
export const DisabledOption: Story = { args: { items: disciplinesWithDisabled } };
export const Disabled: Story = { args: { disabled: true } };
