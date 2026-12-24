import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { SelectableChipGroup } from '../../src';
import { componentDocs } from '../support/counterparts';
import { disciplinesWithDisabled } from '../support/options';

const meta = {
  title: 'Chips/SelectableChipGroup',
  component: SelectableChipGroup,
  args: { label: 'Disciplines', items: disciplinesWithDisabled, selectedKeys: ['design'], onSelectionChange: fn() },
  render: function Render(args) {
    const [keys, setKeys] = useState(args.selectedKeys);
    return <SelectableChipGroup {...args} selectedKeys={keys} onSelectionChange={next => { setKeys(next); args.onSelectionChange(next); }} />;
  },
  parameters: componentDocs('SelectableChipGroup', 'Filter chips that share one selection, either single or multiple.'),
} satisfies Meta<typeof SelectableChipGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};
export const Multiple: Story = {
  args: { multiple: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Research' }));
    await expect(args.onSelectionChange).toHaveBeenCalledWith(['design', 'research']);
  },
};
