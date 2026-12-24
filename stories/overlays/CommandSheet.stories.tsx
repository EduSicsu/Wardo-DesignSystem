import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen } from 'storybook/test';
import { CommandSheet } from '../../src';
import { componentDocs, framed } from '../support/counterparts';

const meta = {
  title: 'Overlays/CommandSheet',
  component: CommandSheet,
  args: {
    trigger: 'Open commands', title: 'Commands',
    commands: [{ id: 'new', label: 'New document', onAction: fn() }, { id: 'share', label: 'Share', onAction: fn() }, { id: 'delete', label: 'Delete', onAction: fn(), disabled: true }],
  },
  parameters: componentDocs('CommandSheet', 'Finds and runs a command by typing.', framed),
} satisfies Meta<typeof CommandSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const NoResults: Story = {
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    await userEvent.type(await screen.findByLabelText('Search commands'), 'zzz');
    await expect(await screen.findByText('No commands found')).toBeVisible();
  },
};
