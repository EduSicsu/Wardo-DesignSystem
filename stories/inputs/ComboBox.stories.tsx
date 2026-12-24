import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen } from 'storybook/test';
import { ComboBox } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';
import { disciplinesWithDisabled } from '../support/options';

const meta = {
  title: 'Inputs/ComboBox',
  component: ComboBox,
  args: { label: 'Discipline', items: disciplinesWithDisabled, placeholder: 'Type to filter', onSelectionChange: fn() },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('ComboBox', 'A text input that filters a list of options as you type.'),
} satisfies Meta<typeof ComboBox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(await screen.findByRole('listbox')).toBeVisible();
  },
};
export const CustomValue: Story = { args: { allowsCustomValue: true, placeholder: 'Choose or type your own' } };
export const Disabled: Story = { args: { disabled: true } };
