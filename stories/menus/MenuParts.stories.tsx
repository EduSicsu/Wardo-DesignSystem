import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu, MenuSection } from 'react-aria-components';
import { ArtworkIcon, Icon, MenuActionItem, MenuDivider, MenuGroupLabel, MenuSurface } from '../../src';
import { componentDocs } from '../support/counterparts';
import { title } from '../support/options';

const meta = {
  title: 'Menus/Menu parts',
  component: MenuSurface,
  subcomponents: { MenuActionItem, MenuDivider, MenuGroupLabel },
  parameters: componentDocs('MenuSurface', 'The pieces MenuButton is made from: MenuSurface, MenuActionItem, MenuDivider and MenuGroupLabel. Use them to compose a custom menu.'),
} satisfies Meta<typeof MenuSurface>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Grouped: Story = {
  render: () => <MenuSurface style={{ maxWidth: '18rem' }}>
    <MenuGroupLabel>Document</MenuGroupLabel>
    <Menu aria-label="Document">
      <MenuActionItem id="edit" label="Save" shortcut="⌘S" />
      <MenuActionItem id="copy" label="Duplicate" shortcut="⌘D" />
      <MenuDivider />
      <MenuActionItem id="more" label="Share" trailingIcon={<ArtworkIcon name="menu-chevron-right" />} />
    </Menu>
  </MenuSurface>,
};
export const ItemTones: Story = {
  render: () => <MenuSurface style={{ maxWidth: '18rem' }}><Menu aria-label="Tones">
    {(['default', 'confirmation', 'warning', 'error', 'neutral'] as const).map(tone => <MenuActionItem key={tone} id={tone} tone={tone} label={title(tone)} leadingIcon={<Icon name="bookmark" />} />)}
  </Menu></MenuSurface>,
};
export const ItemHierarchy: Story = {
  render: () => <MenuSurface style={{ maxWidth: '18rem' }}><Menu aria-label="Hierarchy">
    {(['primary', 'secondary', 'outline', 'text'] as const).map(h => <MenuActionItem key={h} id={h} hierarchy={h} label={title(h)} />)}
  </Menu></MenuSurface>,
};
export const DenseWithSelection: Story = {
  render: () => <MenuSurface style={{ maxWidth: '18rem' }}><Menu aria-label="Sort by"><MenuSection selectionMode="single" defaultSelectedKeys={['name']} aria-label="Sort by">
    {['name', 'date', 'size'].map(id => <MenuActionItem key={id} id={id} dense reserveCheckColumn label={title(id)} />)}
    <MenuActionItem id="owner" dense reserveCheckColumn isDisabled label="Owner" />
  </MenuSection></Menu></MenuSurface>,
};
