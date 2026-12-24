import type { Meta, StoryObj } from '@storybook/react-vite';
import { FABMenu, Icon } from '../../src';
import { componentDocs } from '../support/counterparts';
import { menuItems } from '../support/fixtures';
import { openMenu } from '../support/play';
import { conditionControl, hierarchies, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Actions/FABMenu',
  component: FABMenu,
  args: { label: 'Create', hierarchy: 'primary', leadingIcon: <Icon name="plus" />, items: menuItems },
  argTypes: { hierarchy: { control: 'select', options: hierarchies }, size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl },
  parameters: componentDocs('FABMenu', 'A floating action that opens a short list of things to create or start.'),
} satisfies Meta<typeof FABMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { play: openMenu };
