import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Notification } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { noControl, title } from '../support/options';

const tones = ['info', 'success', 'warning', 'error'] as const;
const meta = {
  title: 'Feedback/Notification',
  component: Notification,
  args: { title: 'New activity', children: 'The library has an update.', tone: 'info' },
  argTypes: { tone: { control: 'inline-radio', options: tones }, actions: noControl },
  parameters: componentDocs('Notification', 'News about something that happened elsewhere.'),
} satisfies Meta<typeof Notification>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Tones: Story = { render: args => <Stack>{tones.map(tone => <Notification {...args} key={tone} tone={tone} title={title(tone)} />)}</Stack> };
export const Dismissible: Story = { args: { onDismiss: fn() } };
