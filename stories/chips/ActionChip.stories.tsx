import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ActionChip, Icon } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Row } from '../support/layout';
import { conditionControl, hierarchies, noControl, sizeControl, sizes, title } from '../support/options';

const meta = {
  title: 'Chips/ActionChip',
  component: ActionChip,
  args: { children: 'Favourites', onClick: fn() },
  argTypes: { hierarchy: { control: 'select', options: hierarchies }, size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl },
  parameters: componentDocs('ActionChip', 'A compact action, such as a suggestion or a shortcut.'),
} satisfies Meta<typeof ActionChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  render: args => <Row>
    <ActionChip {...args}>Default</ActionChip><ActionChip {...args} selected>Selected</ActionChip>
    <ActionChip {...args} leadingIcon={<Icon name="plus" />}>With icon</ActionChip><ActionChip {...args} disabled>Disabled</ActionChip>
  </Row>,
};
export const Hierarchy: Story = { render: args => <Row>{hierarchies.map(h => <ActionChip {...args} key={h} hierarchy={h}>{title(h)}</ActionChip>)}</Row> };
export const Sizes: Story = { render: args => <Row>{sizes.map(size => <ActionChip {...args} key={size} size={size}>{size}</ActionChip>)}</Row> };
