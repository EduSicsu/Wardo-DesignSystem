import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { TokenField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Inputs/TokenField',
  component: TokenField,
  args: { label: 'Add a tag', tokens: ['Wardo', 'Design'], placeholder: 'Type and press Enter', onTokensChange: fn() },
  render: function Render(args) {
    const [tokens, setTokens] = useState(args.tokens);
    return <Narrow width="32rem"><TokenField {...args} tokens={tokens} onTokensChange={next => { setTokens(next); args.onTokensChange(next); }} /></Narrow>;
  },
  parameters: componentDocs('TokenField', 'Collects several short values. Enter or a comma adds one, and focus moves to a neighbour when one is removed.'),
} satisfies Meta<typeof TokenField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AddsToken: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Add a tag'), 'Tokens{Enter}');
    await expect(args.onTokensChange).toHaveBeenCalledWith(['Wardo', 'Design', 'Tokens']);
  },
};
export const Empty: Story = { args: { tokens: [] } };
export const Disabled: Story = { args: { disabled: true } };
