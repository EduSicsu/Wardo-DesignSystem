import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs as AriaTabs, TabList, TabPanel } from 'react-aria-components';
import { expect, fn } from 'storybook/test';
import { TabItem, Tabs } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { title } from '../support/options';

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  subcomponents: { TabItem },
  args: {
    label: 'Project sections', onSelectionChange: fn(),
    items: [
      { id: 'overview', label: 'Overview', content: <p>What the project is about.</p> },
      { id: 'activity', label: 'Activity', content: <p>What changed recently.</p> },
      { id: 'billing', label: 'Billing', content: null, disabled: true },
    ],
  },
  parameters: componentDocs('Tabs', 'Switches between related panels in place. TabItem is the single tab, for custom tab lists.'),
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('tab', { name: 'Activity' }));
    await expect(canvas.getByText('What changed recently.')).toBeVisible();
  },
};
export const Vertical: Story = { args: { orientation: 'vertical' } };
export const ItemVariants: Story = {
  render: () => <Stack>{(['underline', 'pill', 'default'] as const).map(variant => <AriaTabs key={variant} className="wardo-tabs">
    <TabList aria-label={title(variant)}>
      <TabItem id="one" variant={variant}>{title(variant)}</TabItem><TabItem id="two" variant={variant}>Second</TabItem><TabItem id="three" variant={variant} isDisabled>Disabled</TabItem>
    </TabList>
    <TabPanel id="one" className="wardo-tab-panel">First panel</TabPanel><TabPanel id="two" className="wardo-tab-panel">Second panel</TabPanel><TabPanel id="three" />
  </AriaTabs>)}</Stack>,
};
