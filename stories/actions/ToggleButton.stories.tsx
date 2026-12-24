import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Icon, ToggleButton } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Row } from '../support/layout';
import { conditionControl, hierarchies, noControl, sizeControl, sizes, title } from '../support/options';

const meta = {
  title: 'Actions/ToggleButton',
  component: ToggleButton,
  args: { children: 'Follow', hierarchy: 'secondary', onSelectedChange: fn() },
  argTypes: { hierarchy: { control: 'select', options: hierarchies }, size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl },
  parameters: componentDocs('ToggleButton', 'A button that keeps an on or off state. Use `selected` to control it, or `defaultSelected` to let it manage itself.'),
} satisfies Meta<typeof ToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
  },
};
export const SelectedByHierarchy: Story = { render: args => <Row>{hierarchies.map(h => <ToggleButton {...args} key={h} hierarchy={h} defaultSelected>{title(h)}</ToggleButton>)}</Row> };
export const IconOnly: Story = {
  render: args => <Row>{sizes.slice(0, 5).map(size => <ToggleButton {...args} key={size} size={size} aria-label={`Bookmark, size ${size}`} leadingIcon={<Icon name="bookmark" />}>{undefined}</ToggleButton>)}</Row>,
};
export const Disabled: Story = { args: { disabled: true, defaultSelected: true } };
