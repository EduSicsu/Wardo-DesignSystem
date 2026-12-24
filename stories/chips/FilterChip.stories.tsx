import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { FilterChip } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Row } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Chips/FilterChip',
  component: FilterChip,
  args: { children: 'Only available', onSelectedChange: fn() },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl },
  parameters: componentDocs('FilterChip', 'Turns one filter on or off.'),
} satisfies Meta<typeof FilterChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
  },
};
export const States: Story = {
  render: args => <Row>
    <FilterChip {...args}>Off</FilterChip><FilterChip {...args} defaultSelected>On</FilterChip>
    <FilterChip {...args} disabled>Disabled</FilterChip><FilterChip {...args} disabled defaultSelected>Disabled and on</FilterChip>
  </Row>,
};
