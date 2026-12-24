import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataInput } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl, title } from '../support/options';

const meta = {
  title: 'Inputs/DataInput',
  component: DataInput,
  args: { label: 'Email', kind: 'email', placeholder: 'alex@example.com' },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl, inputRef: noControl },
  parameters: componentDocs('DataInput', 'A TextField that sets the right input type, so phones show the matching keyboard.'),
} satisfies Meta<typeof DataInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const Kinds: Story = { render: () => <Grid>{(['text', 'email', 'tel', 'url', 'date', 'time', 'number'] as const).map(kind => <DataInput key={kind} kind={kind} label={title(kind)} />)}</Grid> };
