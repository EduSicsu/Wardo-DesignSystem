import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { PasswordField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/PasswordField',
  component: PasswordField,
  args: { label: 'Password', placeholder: 'Enter your password' },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, inputRef: noControl },
  parameters: componentDocs('PasswordField', 'A password input with a button to show or hide what was typed.'),
} satisfies Meta<typeof PasswordField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const Revealed: Story = {
  args: { defaultValue: 'an example phrase' },
  decorators: [Story => <Narrow><Story /></Narrow>],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show password' }));
    await expect(canvas.getByLabelText('Password')).toHaveAttribute('type', 'text');
  },
};
export const States: Story = {
  render: args => <Grid>
    <PasswordField {...args} label="With a hint" hint="At least 12 characters." />
    <PasswordField {...args} label="Error" error="Enter your password." />
    <PasswordField {...args} label="Disabled" disabled />
  </Grid>,
};
