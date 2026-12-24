import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Banner, Button } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { noControl, title } from '../support/options';

const tones = ['info', 'success', 'warning', 'error'] as const;
const meta = {
  title: 'Feedback/Banner',
  component: Banner,
  args: { title: 'Your changes are ready', children: 'Review and save when you are ready.', tone: 'info' },
  argTypes: { tone: { control: 'inline-radio', options: tones }, actions: noControl },
  parameters: componentDocs('Banner', 'A message about the page or the account. The error tone is announced straight away, and the others wait their turn.'),
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Tones: Story = { render: args => <Stack>{tones.map(tone => <Banner {...args} key={tone} tone={tone} title={title(tone)} />)}</Stack> };
export const WithActions: Story = { args: { actions: <Button size="S" hierarchy="secondary">Review</Button>, onDismiss: fn() } };
