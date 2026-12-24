import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavigationBar } from '../../src';
import { componentDocs } from '../support/counterparts';
import { destinations } from '../support/fixtures';

const meta = {
  title: 'Navigation/NavigationBar',
  component: NavigationBar,
  args: { items: destinations, current: 'home', label: 'Main navigation' },
  parameters: componentDocs('NavigationBar', 'The base navigation list. The bottom bar, side navigation and rail build on it.'),
} satisfies Meta<typeof NavigationBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { vertical: true } };
