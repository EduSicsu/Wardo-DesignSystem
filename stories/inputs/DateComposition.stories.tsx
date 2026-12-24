import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateComposition } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Inputs/DateComposition',
  component: DateComposition,
  args: { label: 'Date and time' },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('DateComposition', 'A date and a time grouped as one question.'),
} satisfies Meta<typeof DateComposition>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Disabled: Story = { args: { disabled: true } };
