import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { CollapsibleChipGroup, FilterChip } from '../../src';
import { componentDocs } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Chips/CollapsibleChipGroup',
  component: CollapsibleChipGroup,
  args: {
    label: 'Filters',
    children: <><FilterChip>Active</FilterChip><FilterChip>Shared</FilterChip></>,
    more: <><FilterChip>Archived</FilterChip><FilterChip>Drafts</FilterChip></>,
  },
  argTypes: { children: noControl, more: noControl },
  parameters: componentDocs('CollapsibleChipGroup', 'Shows the main chips first and keeps the rest behind a button.'),
} satisfies Meta<typeof CollapsibleChipGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Expanded: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show all' }));
    await expect(canvas.getByRole('button', { name: 'Archived' })).toBeVisible();
  },
};
