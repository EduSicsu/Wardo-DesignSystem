import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContentCard, ContentGrid } from '../../src';
import { componentDocs } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Content/ContentGrid',
  component: ContentGrid,
  args: { minItemWidth: '15rem', lazy: false, children: ['Atlas', 'Birch', 'Cedar', 'Dune', 'Elm', 'Fjord'].map(name => <ContentCard key={name} heading={name}><p>Project details.</p></ContentCard>) },
  argTypes: { children: noControl },
  parameters: componentDocs('ContentGrid', 'Fits as many columns as the space allows. `lazy` marks the grid for browser content skipping on long lists.'),
} satisfies Meta<typeof ContentGrid>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const NarrowItems: Story = { args: { minItemWidth: '9rem' } };
