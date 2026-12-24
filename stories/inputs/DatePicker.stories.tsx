import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/DatePicker',
  component: DatePicker,
  args: { label: 'Delivery date', defaultValue: '2027-03-14' },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl, inputRef: noControl },
  parameters: componentDocs('DatePicker', "Uses the browser's own date input, so the calendar and date format follow the person's device."),
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const States: Story = {
  render: args => <Grid>
    <DatePicker {...args} label="Empty" defaultValue={undefined} />
    <DatePicker {...args} label="Error" error="Choose a date in the future." />
    <DatePicker {...args} label="Disabled" disabled />
  </Grid>,
};
