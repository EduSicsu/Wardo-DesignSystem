import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Stepper } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Inputs/Stepper',
  component: Stepper,
  args: { label: 'Guests', defaultValue: 2, min: 0, max: 5, onValueChange: fn() },
  parameters: componentDocs('Stepper', 'A number people nudge up or down. The buttons disable at the limits.'),
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Increase Guests' }));
    await expect(args.onValueChange).toHaveBeenCalledWith(3);
  },
};
export const AtMaximum: Story = { args: { defaultValue: 5 } };
export const Disabled: Story = { args: { disabled: true } };
