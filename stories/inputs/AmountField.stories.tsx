import type { Meta, StoryObj } from '@storybook/react-vite';
import { AmountField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/AmountField',
  component: AmountField,
  args: { label: 'Budget', currency: 'EUR', defaultValue: 250 },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl, inputRef: noControl },
  parameters: componentDocs('AmountField', 'A money input. The currency code shows as the hint unless you give another hint.'),
} satisfies Meta<typeof AmountField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const States: Story = {
  render: args => <Grid><AmountField {...args} label="Error" error="Enter an amount above zero." /><AmountField {...args} label="Disabled" disabled /></Grid>,
};
