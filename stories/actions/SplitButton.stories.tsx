import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SplitButton } from '../../src';
import { componentDocs } from '../support/counterparts';
import { menuItems } from '../support/fixtures';
import { conditionControl, hierarchies, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Actions/SplitButton',
  component: SplitButton,
  args: { children: 'Save document', menuLabel: 'More actions', items: menuItems, onClick: fn() },
  argTypes: { hierarchy: { control: 'select', options: hierarchies }, size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl },
  parameters: componentDocs('SplitButton', 'A default action with a menu of related actions beside it.'),
} satisfies Meta<typeof SplitButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Secondary: Story = { args: { hierarchy: 'secondary' } };
export const Disabled: Story = { args: { disabled: true } };
