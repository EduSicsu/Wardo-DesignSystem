import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Feedback/Badge',
  component: Badge,
  args: { children: '3', label: '3 unread messages' },
  parameters: componentDocs('Badge', 'A small count or marker. `label` gives screen readers the full meaning.'),
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Count: Story = {};
export const LargeCount: Story = { args: { children: '99+', label: 'More than 99 unread messages' } };
export const InText: Story = { render: args => <p>Messages <Badge {...args} /></p> };
