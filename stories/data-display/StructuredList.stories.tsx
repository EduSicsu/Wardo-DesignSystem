import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, Button, Icon, ListItem, ListSectionFooter, ListSectionHeader, StatusLabel, StructuredList } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';
import { noControl } from '../support/options';

const meta = {
  title: 'Data display/StructuredList',
  component: StructuredList,
  subcomponents: { ListItem, ListSectionHeader, ListSectionFooter },
  args: { label: 'Team members' },
  argTypes: { children: noControl },
  decorators: [Story => <Narrow width="32rem"><Story /></Narrow>],
  parameters: componentDocs('StructuredList', 'Rows with a title, a description and optional content at each end. ListItem is the row, with ListSectionHeader and ListSectionFooter around the list.'),
} satisfies Meta<typeof StructuredList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { children: <><ListItem leading={<Avatar name="Alex Morgan" />} title="Alex Morgan" description="Designer" /><ListItem leading={<Avatar name="Sam Lee" />} title="Sam Lee" description="Engineer" /></> },
};
export const WithSection: Story = {
  render: args => <>
    <ListSectionHeader actions={<Button size="S" hierarchy="text">Invite</Button>}>Team</ListSectionHeader>
    <StructuredList {...args}>
      <ListItem title="Alex Morgan" trailing={<StatusLabel tone="success">Active</StatusLabel>} />
      <ListItem title="Sam Lee" trailing={<StatusLabel tone="warning">Away</StatusLabel>} />
    </StructuredList>
    <ListSectionFooter>Two members in this workspace.</ListSectionFooter>
  </>,
};
export const LinkedRows: Story = {
  args: { label: 'Settings', children: <><ListItem href="#profile" title="Profile" trailing={<Icon name="arrow-right" />} /><ListItem href="#alerts" title="Alerts" description="Email and push" trailing={<Icon name="arrow-right" />} /></> },
};
