import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextArea } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/TextArea',
  component: TextArea,
  args: { label: 'About your project', placeholder: 'What are you working on?', rows: 4 },
  argTypes: { size: sizeControl, condition: conditionControl },
  parameters: componentDocs('TextArea', 'A labelled field for longer text.'),
} satisfies Meta<typeof TextArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const States: Story = {
  render: args => <Grid>
    <TextArea {...args} label="With a hint" hint="Two or three sentences." />
    <TextArea {...args} label="Error" error="Add a short description." />
    <TextArea {...args} label="Filled" appearance="filled" />
    <TextArea {...args} label="Disabled" disabled />
  </Grid>,
};
