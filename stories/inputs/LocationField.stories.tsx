import type { Meta, StoryObj } from '@storybook/react-vite';
import { LocationField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/LocationField',
  component: LocationField,
  args: { label: 'City', placeholder: 'Lisbon' },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl, inputRef: noControl },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('LocationField', 'A TextField set up to autofill a city. It does not look up places.'),
} satisfies Meta<typeof LocationField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Error: Story = { args: { error: 'Enter a city.' } };
export const Disabled: Story = { args: { disabled: true } };
