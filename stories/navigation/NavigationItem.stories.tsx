import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, NavigationItem } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Specimen } from '../support/layout';
import { noControl, title } from '../support/options';

const meta = {
  title: 'Navigation/NavigationItem',
  component: NavigationItem,
  args: { id: 'events', label: 'Events', href: '#events', layout: 'horizontal', current: false, icon: <Icon name="events" width={24} height={24} /> },
  argTypes: { layout: { control: 'inline-radio', options: ['horizontal', 'vertical', 'text-only'] }, icon: noControl },
  parameters: componentDocs('NavigationItem', 'One destination inside a navigation bar, rail or sidebar.'),
} satisfies Meta<typeof NavigationItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const LayoutsAndStates: Story = {
  render: args => <Grid>{(['horizontal', 'vertical', 'text-only'] as const).flatMap(layout => [
    <Specimen key={layout} label={title(layout)}><NavigationItem {...args} layout={layout} /></Specimen>,
    <Specimen key={`${layout}-current`} label={`${title(layout)}, current`}><NavigationItem {...args} layout={layout} current /></Specimen>,
    <Specimen key={`${layout}-badge`} label={`${title(layout)}, badge`}><NavigationItem {...args} layout={layout} badge={3} badgeLabel="3 unread events" /></Specimen>,
    <Specimen key={`${layout}-disabled`} label={`${title(layout)}, disabled`}><NavigationItem {...args} layout={layout} disabled /></Specimen>,
  ])}</Grid>,
};
