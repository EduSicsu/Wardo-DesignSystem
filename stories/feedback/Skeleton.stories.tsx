import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  args: { width: '100%', height: '1rem', shape: 'rectangle', label: 'Loading content' },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('Skeleton', 'Holds the place of content that is still loading, so the layout does not jump.'),
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Rectangle: Story = {};
export const Circle: Story = { args: { shape: 'circle', width: 48, height: 48 } };
export const Card: Story = { args: { height: '9rem', label: 'Loading card' } };
