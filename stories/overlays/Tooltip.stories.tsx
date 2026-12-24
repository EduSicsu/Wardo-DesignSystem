import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen } from 'storybook/test';
import { Tooltip } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Overlays/Tooltip',
  component: Tooltip,
  args: { trigger: 'Show help', children: 'Helpful information about this action.', delay: 500 },
  decorators: [Story => <div style={{ paddingBlockStart: '4rem' }}><Story /></div>],
  parameters: componentDocs('Tooltip', 'A short hint on hover or keyboard focus. Do not put anything essential in it, because touch users may never see it.'),
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Visible: Story = {
  play: async ({ userEvent }) => {
    await userEvent.tab();
    await expect(await screen.findByRole('tooltip')).toBeVisible();
  },
};
