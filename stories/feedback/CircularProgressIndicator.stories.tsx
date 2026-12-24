import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircularProgressIndicator } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Feedback/CircularProgressIndicator',
  component: CircularProgressIndicator,
  args: { label: 'Upload progress', value: 64 },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
  parameters: componentDocs('CircularProgressIndicator', 'The round version of ProgressIndicator, for tight spaces.'),
} satisfies Meta<typeof CircularProgressIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Determinate: Story = {};
export const Indeterminate: Story = { args: { value: undefined } };
