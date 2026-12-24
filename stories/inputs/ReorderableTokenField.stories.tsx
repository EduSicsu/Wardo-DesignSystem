import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { ReorderableTokenField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Inputs/ReorderableTokenField',
  component: ReorderableTokenField,
  args: { label: 'Priorities', tokens: ['Alpha', 'Beta', 'Gamma'], onTokensChange: fn() },
  render: function Render(args) {
    const [tokens, setTokens] = useState(args.tokens);
    return <Narrow width="32rem"><ReorderableTokenField {...args} tokens={tokens} onTokensChange={next => { setTokens(next); args.onTokensChange(next); }} /></Narrow>;
  },
  parameters: componentDocs('ReorderableTokenField', 'A TokenField whose order matters. Buttons move each item, and the new position is announced.'),
} satisfies Meta<typeof ReorderableTokenField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Move Alpha later' }));
    await expect(args.onTokensChange).toHaveBeenCalledWith(['Beta', 'Alpha', 'Gamma']);
  },
};
export const Disabled: Story = { args: { disabled: true } };
