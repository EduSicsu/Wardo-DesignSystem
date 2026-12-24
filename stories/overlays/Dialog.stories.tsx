import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen } from 'storybook/test';
import { Button, Dialog } from '../../src';
import { componentDocs, framed } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  args: { trigger: 'Review changes', title: 'Review your changes', children: <p>Check your changes before continuing.</p>, onOpenChange: fn() },
  argTypes: { children: noControl, actions: noControl },
  parameters: componentDocs('Dialog', 'Asks for a decision or a short task before anything else. Focus stays inside and returns to the trigger when it closes.', framed),
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true, actions: <><Button hierarchy="text">Keep editing</Button><Button>Confirm changes</Button></> } };
export const ClosesWithEscape: Story = {
  tags: ['!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(await screen.findByRole('dialog')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  },
};
