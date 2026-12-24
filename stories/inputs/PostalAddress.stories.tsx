import type { Meta, StoryObj } from '@storybook/react-vite';
import { PostalAddress } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Inputs/PostalAddress',
  component: PostalAddress,
  args: { prefix: 'delivery' },
  decorators: [Story => <Narrow width="32rem"><Story /></Narrow>],
  parameters: componentDocs('PostalAddress', 'A full address as one group. `prefix` keeps field names unique when a form has two addresses.'),
} satisfies Meta<typeof PostalAddress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Disabled: Story = { args: { disabled: true } };
