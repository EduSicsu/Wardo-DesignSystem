import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { DismissibleNotice } from '../../src';
import { componentDocs } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Feedback/DismissibleNotice',
  component: DismissibleNotice,
  args: { title: 'Try the new themes', children: 'Ten colour themes are ready to use.', onDismiss: fn() },
  argTypes: { actions: noControl },
  parameters: componentDocs('DismissibleNotice', 'A Banner that hides itself when it is dismissed. Remember the choice in `onDismiss` if it should stay hidden.'),
} satisfies Meta<typeof DismissibleNotice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Dismissed: Story = {
  tags: ['!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss notification' }));
    await expect(args.onDismiss).toHaveBeenCalled();
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
  },
};
