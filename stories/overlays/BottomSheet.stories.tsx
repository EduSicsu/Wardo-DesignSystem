import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomSheet } from '../../src';
import { componentDocs, framed } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Overlays/BottomSheet',
  component: BottomSheet,
  args: { trigger: 'Choose a destination', title: 'Choose a destination', children: <p>Pick where the file should go.</p> },
  argTypes: { children: noControl, actions: noControl },
  parameters: componentDocs('BottomSheet', 'A dialog attached to the bottom edge, for small screens.', framed),
} satisfies Meta<typeof BottomSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
