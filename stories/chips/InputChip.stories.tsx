import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { InputChip } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Chips/InputChip',
  component: InputChip,
  args: { children: 'Lisbon', removeLabel: 'Remove Lisbon', onRemove: fn() },
  parameters: componentDocs('InputChip', 'A value someone entered, with a button to remove it. Give each chip its own `removeLabel`.'),
} satisfies Meta<typeof InputChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Lisbon' }));
    await expect(args.onRemove).toHaveBeenCalled();
  },
};
export const Disabled: Story = { args: { disabled: true } };
