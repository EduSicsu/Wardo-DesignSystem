import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SelectionList } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';
import { disciplinesWithDisabled } from '../support/options';

const meta = {
  title: 'Selection/SelectionList',
  component: SelectionList,
  args: { label: 'Available disciplines', items: disciplinesWithDisabled, selectedKeys: ['design'], onSelectionChange: fn() },
  render: function Render(args) {
    const [keys, setKeys] = useState(args.selectedKeys);
    return <Narrow><SelectionList {...args} selectedKeys={keys} onSelectionChange={next => { setKeys(next); args.onSelectionChange?.(next); }} /></Narrow>;
  },
  parameters: componentDocs('SelectionList', 'A visible list of options with arrow-key navigation.'),
} satisfies Meta<typeof SelectionList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};
export const Multiple: Story = { args: { selectionMode: 'multiple', selectedKeys: ['design', 'research'] } };
