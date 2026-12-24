import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActionChip, ChipGroup, MetadataTag } from '../../src';
import { componentDocs } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Chips/ChipGroup',
  component: ChipGroup,
  args: { label: 'Suggestions', children: ['Near me', 'This weekend', 'Free entry', 'Outdoors'].map(name => <ActionChip key={name}>{name}</ActionChip>) },
  argTypes: { children: noControl },
  parameters: componentDocs('ChipGroup', 'Wraps related chips or tags under one accessible name.'),
} satisfies Meta<typeof ChipGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Actions: Story = {};
export const Tags: Story = { args: { label: 'Topics', children: ['Design', 'Tokens', 'React'].map(name => <MetadataTag key={name} tone="brand">{name}</MetadataTag>) } };
