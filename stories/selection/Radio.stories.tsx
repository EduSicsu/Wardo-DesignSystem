import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { conditionControl, sizeControl, sizes } from '../support/options';

const meta = {
  title: 'Selection/Radio',
  component: Radio,
  args: { label: 'Comfortable', name: 'density' },
  argTypes: { size: sizeControl, condition: conditionControl },
  parameters: componentDocs('Radio', 'A single radio input. Most forms should use RadioGroup, which supplies the group label.'),
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  render: () => <Stack>
    <Radio name="states" label="Not selected" /><Radio name="states" label="Selected" defaultChecked />
    <Radio name="states-hint" label="With a hint" hint="Best for most screens." />
    <Radio name="states-disabled" label="Disabled" disabled /><Radio name="states-disabled" label="Disabled and selected" disabled defaultChecked />
  </Stack>,
};
export const Sizes: Story = { render: () => <Stack>{sizes.map(size => <Radio key={size} name={`size-${size}`} size={size} label={`Size ${size}`} defaultChecked />)}</Stack> };
