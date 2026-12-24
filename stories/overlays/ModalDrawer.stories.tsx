import type { Meta, StoryObj } from '@storybook/react-vite';
import { ModalDrawer, SideNavigation } from '../../src';
import { componentDocs, framed } from '../support/counterparts';
import { destinations } from '../support/fixtures';
import { noControl } from '../support/options';

const meta = {
  title: 'Overlays/ModalDrawer',
  component: ModalDrawer,
  args: { trigger: 'Open navigation', title: 'Navigation', children: <SideNavigation items={destinations} current="home" /> },
  argTypes: { children: noControl, actions: noControl },
  parameters: componentDocs('ModalDrawer', 'Navigation from the start edge of the screen, for small screens.', framed),
} satisfies Meta<typeof ModalDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
