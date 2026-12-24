import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimePicker } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/TimePicker',
  component: TimePicker,
  args: { label: 'Start time', defaultValue: '09:30' },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl, inputRef: noControl },
  parameters: componentDocs('TimePicker', "Uses the browser's own time input."),
} satisfies Meta<typeof TimePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const States: Story = {
  render: args => <Grid><TimePicker {...args} label="Error" error="Choose a time before 18:00." /><TimePicker {...args} label="Disabled" disabled /></Grid>,
};
