import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ValuePicker } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';
import { disciplines } from '../support/options';

const meta = {
  title: 'Inputs/ValuePicker',
  component: ValuePicker,
  args: { label: 'Discipline', items: disciplines, placeholder: 'Choose one', onSelectionChange: fn() },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('ValuePicker', 'The Figma Value Picker. On the web it shares its behaviour with ComboBox.'),
} satisfies Meta<typeof ValuePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Disabled: Story = { args: { disabled: true } };
