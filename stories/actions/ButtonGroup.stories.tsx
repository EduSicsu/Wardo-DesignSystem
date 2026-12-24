import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ButtonGroup } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { noControl, sizes } from '../support/options';

const meta = {
  title: 'Actions/ButtonGroup',
  component: ButtonGroup,
  args: {
    label: 'View settings', connected: false,
    children: <><Button hierarchy="secondary">List</Button><Button hierarchy="secondary">Grid</Button><Button hierarchy="secondary">Map</Button></>,
  },
  argTypes: { children: noControl },
  parameters: componentDocs('ButtonGroup', 'Groups related buttons under one accessible name. `connected` joins them into a single bar.'),
} satisfies Meta<typeof ButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {};
export const Connected: Story = { args: { connected: true } };
export const ConnectedSizes: Story = {
  render: () => <Stack>{sizes.slice(0, 5).map(size => <ButtonGroup key={size} label={`View settings, size ${size}`} connected>
    <Button hierarchy="secondary" size={size}>List</Button><Button hierarchy="secondary" size={size}>Grid</Button>
  </ButtonGroup>)}</Stack>,
};
