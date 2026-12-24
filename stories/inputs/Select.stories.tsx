import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl, sizes } from '../support/options';

const meta = {
  title: 'Inputs/Select',
  component: Select,
  args: { label: 'Workspace', children: <><option>Personal projects</option><option>Design team</option><option>Research</option></> },
  argTypes: { size: sizeControl, condition: conditionControl, children: noControl },
  parameters: componentDocs('Select', 'A native select with Wardo styling. Use ComboBox when the list is long enough to need typing.'),
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const States: Story = {
  render: args => <Grid>
    <Select {...args} label="With a hint" hint="You can change this later." />
    <Select {...args} label="Error" error="Choose a workspace." />
    <Select {...args} label="Filled" appearance="filled" />
    <Select {...args} label="Disabled" disabled />
  </Grid>,
};
export const Sizes: Story = { render: args => <Grid>{sizes.map(size => <Select {...args} key={size} label={`Size ${size}`} size={size} />)}</Grid> };
