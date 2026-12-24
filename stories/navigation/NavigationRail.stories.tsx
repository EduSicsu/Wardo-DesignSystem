import type { Meta, StoryObj } from '@storybook/react-vite';
import { NavigationRail } from '../../src';
import { componentDocs } from '../support/counterparts';
import { destinations } from '../support/fixtures';

const meta = {
  title: 'Navigation/NavigationRail',
  component: NavigationRail,
  args: { items: destinations, current: 'home', label: 'Main navigation' },
  parameters: componentDocs('NavigationRail', 'A narrow sidebar for medium-width screens.'),
} satisfies Meta<typeof NavigationRail>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
