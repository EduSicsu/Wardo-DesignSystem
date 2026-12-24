import type { Meta, StoryObj } from '@storybook/react-vite';
import { SideNavigation } from '../../src';
import { componentDocs } from '../support/counterparts';
import { destinations } from '../support/fixtures';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Navigation/SideNavigation',
  component: SideNavigation,
  args: { items: destinations, current: 'events', label: 'Sidebar' },
  decorators: [Story => <Narrow width="16rem"><Story /></Narrow>],
  parameters: componentDocs('SideNavigation', 'A labelled sidebar for wide screens.'),
} satisfies Meta<typeof SideNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
