import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArtworkIcon, Button, Toolbar } from '../../src';
import { componentDocs } from '../support/counterparts';
import { noControl } from '../support/options';

const actions = [
  ['toolbar-save-all', 'Save all'], ['toolbar-eye', 'Preview'], ['toolbar-archive', 'Archive'], ['toolbar-trash-2', 'Delete'], ['toolbar-circle-ellipsis', 'More'],
] as const;
const meta = {
  title: 'Navigation/Toolbar',
  component: Toolbar,
  args: {
    label: 'Document actions',
    children: actions.map(([icon, label]) => <Button key={icon} hierarchy="text" aria-label={label} leadingIcon={<ArtworkIcon name={icon} />} />),
  },
  argTypes: { children: noControl },
  parameters: componentDocs('Toolbar', 'Groups controls so Tab reaches the toolbar once and the arrow keys move inside it.'),
} satisfies Meta<typeof Toolbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' }, decorators: [Story => <div style={{ width: 'fit-content' }}><Story /></div>] };
