import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressIndicator } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Feedback/ProgressIndicator',
  component: ProgressIndicator,
  args: { label: 'Upload progress', value: 64, shape: 'linear' },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('ProgressIndicator', 'How far along a task is. Leave out `value` when the length is unknown.'),
} satisfies Meta<typeof ProgressIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Determinate: Story = {};
export const Indeterminate: Story = { args: { value: undefined } };
export const Complete: Story = { args: { value: 100 } };
