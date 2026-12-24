import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Actions/Link',
  component: Link,
  args: { href: '#details', children: 'Read the details' },
  parameters: componentDocs('Link', 'Takes someone to another place. Use a Button when something happens on the page instead.'),
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Standalone: Story = {};
export const InText: Story = { render: args => <p>Your changes are saved. <Link {...args}>Read the details</Link> before you publish.</p> };
