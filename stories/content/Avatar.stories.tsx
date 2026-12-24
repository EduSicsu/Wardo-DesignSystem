import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from '../../src';
import { componentDocs } from '../support/counterparts';
import { landscape } from '../support/fixtures';
import { Row } from '../support/layout';

const meta = {
  title: 'Content/Avatar',
  component: Avatar,
  args: { name: 'Alex Morgan', size: 40 },
  parameters: componentDocs('Avatar', 'A person or team. It falls back to initials when there is no image or the image fails.'),
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};
export const Image: Story = { args: { src: landscape } };
export const Sizes: Story = { render: args => <Row>{[24, 32, 40, 56, 80].map(size => <Avatar {...args} key={size} size={size} />)}</Row> };
