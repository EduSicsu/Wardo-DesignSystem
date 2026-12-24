import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { PageIndicators } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Navigation/PageIndicators',
  component: PageIndicators,
  args: { page: 1, count: 5, onPageChange: fn() },
  render: function Render(args) {
    const [page, setPage] = useState(args.page);
    return <PageIndicators {...args} page={page} onPageChange={next => { setPage(next); args.onPageChange(next); }} />;
  },
  parameters: componentDocs('PageIndicators', 'Dots for a short set of swipeable pages. `page` counts from zero.'),
} satisfies Meta<typeof PageIndicators>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
