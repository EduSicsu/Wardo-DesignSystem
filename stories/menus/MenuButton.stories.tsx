import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Icon, MenuButton, type MenuButtonProps } from '../../src';
import { componentDocs } from '../support/counterparts';
import { menuItems } from '../support/fixtures';
import { Row } from '../support/layout';
import { conditionControl, disciplines, hierarchies, noControl, sizeControl, title, tones } from '../support/options';
import { openMenu } from '../support/play';

const meta = {
  title: 'Menus/MenuButton',
  component: MenuButton,
  args: { label: 'File actions', items: menuItems, onAction: fn() },
  argTypes: {
    hierarchy: { control: 'select', options: hierarchies }, tone: { control: 'select', options: tones },
    size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl,
  },
  parameters: componentDocs('MenuButton', 'A button that opens a menu. Entries can have descriptions, submenus and disabled states. For right-to-left menus, pass `locale` and `dir`.'),
} satisfies Meta<typeof MenuButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Open: Story = { play: openMenu };
export const Hierarchy: Story = { render: args => <Row>{hierarchies.map(h => <MenuButton {...args} key={h} hierarchy={h} label={title(h)} />)}</Row> };
export const WithLeadingIcon: Story = { args: { leadingIcon: <Icon name="plus" />, label: 'Add' } };
export const MultipleSelection: Story = {
  render: function Render(args) {
    const [keys, setKeys] = useState<MenuButtonProps['selectedKeys']>(new Set(['design']));
    return <MenuButton {...args} label="Disciplines" items={disciplines} selectionMode="multiple" selectedKeys={keys} onSelectionChange={setKeys} />;
  },
  play: openMenu,
};
export const Disabled: Story = { args: { disabled: true } };
