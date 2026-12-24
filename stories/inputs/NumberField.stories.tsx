import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/NumberField',
  component: NumberField,
  args: { label: 'Team members', defaultValue: 3, min: 1, max: 20 },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl, inputRef: noControl },
  parameters: componentDocs('NumberField', 'A numeric input with native limits. Use Stepper when people usually change the value by one.'),
} satisfies Meta<typeof NumberField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const States: Story = {
  render: args => <Grid>
    <NumberField {...args} label="With a hint" hint="Between 1 and 20." />
    <NumberField {...args} label="Error" defaultValue={40} error="Choose 20 or fewer." />
    <NumberField {...args} label="Disabled" disabled />
  </Grid>,
};
