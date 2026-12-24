import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Switch } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { conditionControl, conditions, sizeControl, sizes, title } from '../support/options';

const meta = {
  title: 'Selection/Switch',
  component: Switch,
  args: { label: 'Email updates', onChange: fn() },
  argTypes: { size: sizeControl, condition: conditionControl },
  parameters: componentDocs('Switch', 'Turns a setting on or off right away. Use a Checkbox when the choice only applies after saving.'),
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('switch'));
    await expect(canvas.getByRole('switch')).toBeChecked();
  },
};
export const States: Story = {
  render: () => <Stack>
    <Switch label="Off" /><Switch label="On" defaultChecked /><Switch label="With a hint" hint="Occasional news about the system." defaultChecked />
    <Switch label="Disabled" disabled /><Switch label="Disabled and on" disabled defaultChecked />
  </Stack>,
};
export const Sizes: Story = { render: () => <Stack>{sizes.map(size => <Switch key={size} size={size} label={`Size ${size}`} defaultChecked />)}</Stack> };
export const Conditions: Story = { render: () => <Stack>{conditions.map(condition => <Switch key={condition} condition={condition} label={title(condition)} defaultChecked />)}</Stack> };
