import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notification, NotificationScrim } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Overlays/NotificationScrim',
  component: NotificationScrim,
  args: { mode: 'light' },
  render: args => <div style={{ position: 'relative', minHeight: '14rem', padding: '1.5rem' }}>
    <p>Content behind the notification.</p>
    <NotificationScrim {...args} />
    <div style={{ position: 'relative' }}><Notification title="New activity">The library has an update.</Notification></div>
  </div>,
  parameters: componentDocs('NotificationScrim', 'Dims the content behind a notification. It is decorative: the overlay above it handles focus and dismissal.'),
} satisfies Meta<typeof NotificationScrim>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
