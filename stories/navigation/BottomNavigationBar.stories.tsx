import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomNavigationBar } from '../../src';
import { componentDocs } from '../support/counterparts';
import { destinations } from '../support/fixtures';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Navigation/BottomNavigationBar',
  component: BottomNavigationBar,
  args: { items: destinations, current: 'home', label: 'Main navigation' },
  decorators: [Story => <Narrow width="27rem"><Story /></Narrow>],
  parameters: componentDocs('BottomNavigationBar', 'Main destinations on small screens. The application fixes it to the bottom edge.'),
} satisfies Meta<typeof BottomNavigationBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
