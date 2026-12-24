import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tree } from 'react-aria-components';
import { expect, fn } from 'storybook/test';
import { TreeDisclosure, TreeNodeItem, TreeView } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow, Row, Specimen } from '../support/layout';

const items = [
  { id: 'design', label: 'Design files', children: [{ id: 'components', label: 'Components.fig' }, { id: 'tokens', label: 'Tokens.json' }] },
  { id: 'readme', label: 'Readme.md' },
];
const meta = {
  title: 'Data display/TreeView',
  component: TreeView,
  args: { label: 'Project files', items, onSelectionChange: fn() },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('TreeView', 'Nested items that expand and collapse with the arrow keys. TreeNodeItem renders one node, and TreeDisclosure is its arrow.'),
} satisfies Meta<typeof TreeView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Expanded: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: /Expand/ }));
    await expect(await canvas.findByText('Tokens.json')).toBeVisible();
  },
};
export const CustomTree: Story = { render: () => <Tree aria-label="One file" className="wardo-tree">{TreeNodeItem({ id: 'one', label: 'Only file.md' })}</Tree> };
export const Disclosure: Story = { render: () => <Row><Specimen label="Collapsed"><TreeDisclosure expanded={false} /></Specimen><Specimen label="Expanded"><TreeDisclosure expanded /></Specimen></Row> };
