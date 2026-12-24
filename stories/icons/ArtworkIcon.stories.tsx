import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArtworkIcon, type ArtworkIconName } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Specimen } from '../support/layout';

const names = [
  'action-bookmark', 'action-chevron-up', 'action-close', 'button-plus', 'input-clear', 'input-search', 'menu-check', 'menu-chevron-left', 'menu-chevron-right', 'menu-overflow',
  'sidebar-left', 'toolbar-archive', 'toolbar-circle-ellipsis', 'toolbar-eye', 'toolbar-save-all', 'toolbar-trash-2',
  'tree-disclosure-expanded', 'tree-disclosure-ltr', 'tree-disclosure-rtl', 'tree-document', 'tree-folder',
] satisfies ArtworkIconName[];
const meta = {
  title: 'Icons/ArtworkIcon',
  component: ArtworkIcon,
  args: { name: 'tree-folder', label: 'Folder' },
  argTypes: { name: { control: 'select', options: names } },
  parameters: componentDocs('ArtworkIcon', 'Icons exported from Figma at their exact size. Pass `label` only when the icon carries meaning by itself.'),
} satisfies Meta<typeof ArtworkIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Gallery: Story = { render: () => <Grid>{names.map(name => <Specimen key={name} label={name}><ArtworkIcon name={name} /></Specimen>)}</Grid> };
