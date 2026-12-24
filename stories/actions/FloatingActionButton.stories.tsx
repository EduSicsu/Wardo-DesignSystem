import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { FloatingActionButton, Icon } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Row } from '../support/layout';
import { conditionControl, hierarchies, noControl, sizeControl, title } from '../support/options';

const meta = {
  title: 'Actions/FloatingActionButton',
  component: FloatingActionButton,
  args: { children: 'Create', leadingIcon: <Icon name="plus" />, onClick: fn() },
  argTypes: { hierarchy: { control: 'select', options: hierarchies }, size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl },
  parameters: componentDocs('FloatingActionButton', 'The most important action on a screen. The application positions it.'),
} satisfies Meta<typeof FloatingActionButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Extended: Story = {};
export const IconOnly: Story = { args: { children: undefined, 'aria-label': 'Create' } };
export const Hierarchy: Story = { render: args => <Row>{hierarchies.map(h => <FloatingActionButton {...args} key={h} hierarchy={h}>{title(h)}</FloatingActionButton>)}</Row> };
export const Disabled: Story = { args: { disabled: true } };
