import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, NavigationBar, WebHeader } from '../../src';
import { componentDocs } from '../support/counterparts';
import { destinations } from '../support/fixtures';
import { noControl } from '../support/options';

const meta = {
  title: 'Navigation/WebHeader',
  component: WebHeader,
  args: { brand: <strong>Wardo</strong> },
  argTypes: { brand: noControl, children: noControl, actions: noControl },
  parameters: { ...componentDocs('WebHeader', 'The top of a website: brand, navigation and actions.'), surface: 'bare' },
} satisfies Meta<typeof WebHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithNavigation: Story = {
  args: {
    children: <NavigationBar items={destinations.slice(0, 3).map(({ icon, badge, ...item }) => item)} current="home" />,
    actions: <><Button hierarchy="text" size="S">Sign in</Button><Button size="S">Get started</Button></>,
  },
};
export const BrandOnly: Story = {};
