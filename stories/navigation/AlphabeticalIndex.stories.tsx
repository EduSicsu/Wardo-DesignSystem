import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { AlphabeticalIndex } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Navigation/AlphabeticalIndex',
  component: AlphabeticalIndex,
  args: { letters: [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], active: 'C', onSelect: fn() },
  render: function Render(args) {
    const [active, setActive] = useState(args.active);
    return <AlphabeticalIndex {...args} active={active} onSelect={letter => { setActive(letter); args.onSelect(letter); }} />;
  },
  parameters: componentDocs('AlphabeticalIndex', 'Jumps to a letter in a long sorted list. The application scrolls the list.'),
} satisfies Meta<typeof AlphabeticalIndex>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
