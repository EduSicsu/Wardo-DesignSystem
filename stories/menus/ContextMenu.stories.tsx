import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContextMenu } from '../../src';
import { componentDocs } from '../support/counterparts';
import { menuItems } from '../support/fixtures';

const meta = {
  title: 'Menus/ContextMenu',
  component: ContextMenu,
  args: { label: 'Right-click this target', items: menuItems },
  parameters: componentDocs('ContextMenu', 'Opens on right-click, or on long press with touch. Offer the same actions somewhere visible too.'),
} satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Disabled: Story = { args: { disabled: true } };
