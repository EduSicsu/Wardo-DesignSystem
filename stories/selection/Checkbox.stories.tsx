import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Checkbox } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { conditionControl, conditions, sizeControl, sizes, title } from '../support/options';

const meta = {
  title: 'Selection/Checkbox',
  component: Checkbox,
  args: { label: 'Include usage examples', onChange: fn() },
  argTypes: { size: sizeControl, condition: conditionControl },
  parameters: componentDocs('Checkbox', 'Turns an option on or off, on its own or in a list. `indeterminate` shows that only some of a group is selected.'),
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox'));
    await expect(canvas.getByRole('checkbox')).toBeChecked();
  },
};
export const States: Story = {
  render: () => <Stack>
    <Checkbox label="Not checked" /><Checkbox label="Checked" defaultChecked /><Checkbox label="Partly checked" indeterminate />
    <Checkbox label="With a hint" hint="You can change this later." />
    <Checkbox label="Disabled" disabled /><Checkbox label="Disabled and checked" disabled defaultChecked />
  </Stack>,
};
export const Sizes: Story = { render: () => <Stack>{sizes.map(size => <Checkbox key={size} size={size} label={`Size ${size}`} defaultChecked />)}</Stack> };
export const Conditions: Story = { render: () => <Stack>{conditions.map(condition => <Checkbox key={condition} condition={condition} label={title(condition)} defaultChecked />)}</Stack> };
