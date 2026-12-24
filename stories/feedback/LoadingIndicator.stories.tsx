import type { Meta, StoryObj } from '@storybook/react-vite';
import { LoadingIndicator, LoadingSpinner } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Feedback/LoadingIndicator',
  component: LoadingIndicator,
  subcomponents: { LoadingSpinner },
  args: { label: 'Loading projects' },
  parameters: componentDocs('LoadingIndicator', 'A spinner with a visible, announced label. LoadingSpinner is the spinner alone.'),
} satisfies Meta<typeof LoadingIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const SpinnerOnly: Story = { render: () => <LoadingSpinner label="Loading" /> };
