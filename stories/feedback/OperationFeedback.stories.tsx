import type { Meta, StoryObj } from '@storybook/react-vite';
import { OperationFeedback } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { noControl } from '../support/options';

const statuses = ['pending', 'success', 'error'] as const;
const meta = {
  title: 'Feedback/OperationFeedback',
  component: OperationFeedback,
  args: { status: 'pending', children: 'Exporting your project.' },
  argTypes: { status: { control: 'inline-radio', options: statuses }, actions: noControl },
  parameters: componentDocs('OperationFeedback', 'Follows one task from start to finish, with a default title for each status.'),
} satisfies Meta<typeof OperationFeedback>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Statuses: Story = {
  render: () => <Stack>
    <OperationFeedback status="pending">Exporting your project.</OperationFeedback>
    <OperationFeedback status="success">Your export is ready.</OperationFeedback>
    <OperationFeedback status="error">Try exporting again.</OperationFeedback>
  </Stack>,
};
