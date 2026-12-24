import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { RadioGroup } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Selection/RadioGroup',
  component: RadioGroup,
  args: {
    label: 'Preferred density', name: 'density', defaultValue: 'comfortable', onValueChange: fn(),
    options: [{ value: 'compact', label: 'Compact' }, { value: 'comfortable', label: 'Comfortable' }, { value: 'spacious', label: 'Spacious', disabled: true }],
  },
  parameters: componentDocs('RadioGroup', 'One choice from a short, visible list.'),
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Compact' }));
    await expect(args.onValueChange).toHaveBeenCalledWith('compact');
  },
};
export const Disabled: Story = { args: { disabled: true } };
