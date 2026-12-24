import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Navigation/Breadcrumbs',
  component: Breadcrumbs,
  args: { items: [{ label: 'Wardo', href: '#wardo' }, { label: 'Components', href: '#components' }, { label: 'Breadcrumbs' }] },
  parameters: componentDocs('Breadcrumbs', 'Shows where a page sits. The last item is the current page and is not a link.'),
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
