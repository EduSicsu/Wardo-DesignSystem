import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Button, Icon } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Row, Specimen } from '../support/layout';
import { conditionControl, conditions, hierarchies, noControl, sizeControl, sizes, title, tones } from '../support/options';

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Continue', hierarchy: 'primary', tone: 'default', size: 'M', condition: 'normal', onClick: fn() },
  argTypes: {
    hierarchy: { control: 'select', options: hierarchies }, tone: { control: 'select', options: tones },
    size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingIcon: noControl,
  },
  parameters: componentDocs('Button', 'The main action control. Hierarchy sets emphasis, tone sets meaning, and condition sets the shape.'),
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onClick).toHaveBeenCalled();
  },
};
export const Hierarchy: Story = { render: args => <Row>{hierarchies.map(h => <Button {...args} key={h} hierarchy={h}>{title(h)}</Button>)}</Row> };
export const HierarchyByTone: Story = {
  render: args => <Grid>{tones.map(tone => <Specimen key={tone} label={title(tone)}><Row>{hierarchies.map(h => <Button {...args} key={h} size="S" tone={tone} hierarchy={h}>{title(h)}</Button>)}</Row></Specimen>)}</Grid>,
};
export const Sizes: Story = { render: args => <Row>{sizes.map(size => <Button {...args} key={size} size={size}>{size}</Button>)}</Row> };
export const Conditions: Story = { render: args => <Row>{conditions.map(condition => <Button {...args} key={condition} condition={condition}>{title(condition)}</Button>)}</Row> };
export const WithIcons: Story = {
  render: args => <Row>
    <Button {...args} leadingIcon={<Icon name="plus" />}>Create</Button>
    <Button {...args} trailingIcon={<Icon name="arrow-right" />}>Continue</Button>
    <Button {...args} aria-label="Bookmark" leadingIcon={<Icon name="bookmark" />}>{undefined}</Button>
  </Row>,
};
export const States: Story = {
  render: args => <Row>
    <Button {...args}>Default</Button>
    <Button {...args} selected hierarchy="tonal">Selected</Button>
    <Button {...args} busy>Saving</Button>
    <Button {...args} disabled>Disabled</Button>
  </Row>,
};
