import type { Meta, StoryObj } from '@storybook/react-vite';
import { SideSheet } from '../../src';
import { componentDocs, framed } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Overlays/SideSheet',
  component: SideSheet,
  args: { trigger: 'Project details', title: 'Project details', children: <p>Owner, dates and status.</p> },
  argTypes: { children: noControl, actions: noControl },
  parameters: componentDocs('SideSheet', 'Extra detail from the end edge of the screen.', framed),
} satisfies Meta<typeof SideSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
