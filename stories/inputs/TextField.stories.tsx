import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, TextField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow, Specimen } from '../support/layout';
import { conditionControl, conditions, noControl, sizeControl, sizes, title } from '../support/options';

const meta = {
  title: 'Inputs/TextField',
  component: TextField,
  args: { label: 'Your name', placeholder: 'Alex Morgan' },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl, inputRef: noControl },
  parameters: componentDocs('TextField', 'A labelled single-line field with native form behaviour. An error replaces the hint and is linked to the input for screen readers.'),
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const States: Story = {
  render: () => <Grid>
    <TextField label="Empty" placeholder="Alex Morgan" />
    <TextField label="Filled in" defaultValue="Alex Morgan" />
    <TextField label="With a hint" hint="As shown on your passport." />
    <TextField label="Required" required />
    <TextField label="Error" defaultValue="alex@" error="Enter a complete email address." />
    <TextField label="Read only" readOnly defaultValue="Alex Morgan" />
    <TextField label="Disabled" disabled defaultValue="Alex Morgan" />
    <TextField label="Leading icon" leadingIcon={<Icon name="profile" />} />
  </Grid>,
};
export const Appearance: Story = { render: args => <Grid><TextField {...args} label="Outlined" appearance="outlined" /><TextField {...args} label="Filled" appearance="filled" /></Grid> };
export const Sizes: Story = { render: args => <Grid>{sizes.map(size => <TextField {...args} key={size} label={`Size ${size}`} size={size} />)}</Grid> };
export const Conditions: Story = { render: args => <Grid>{conditions.map(condition => <Specimen key={condition} label={title(condition)}><TextField {...args} condition={condition} /></Specimen>)}</Grid> };
