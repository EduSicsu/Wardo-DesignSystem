import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextList, TextListItem } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Content/TextList',
  component: TextList,
  subcomponents: { TextListItem },
  args: { items: ['Choose a theme', 'Combine components', 'Keep the details consistent'], ordered: false },
  parameters: componentDocs('TextList', 'A plain bulleted or numbered list. TextListItem is the single entry.'),
} satisfies Meta<typeof TextList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Bulleted: Story = {};
export const Numbered: Story = { args: { ordered: true } };
export const CustomItems: Story = { render: () => <ul className="wardo-text-list"><TextListItem>Built from <strong>TextListItem</strong></TextListItem></ul> };
