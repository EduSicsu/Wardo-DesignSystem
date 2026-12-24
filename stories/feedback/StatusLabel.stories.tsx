import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusLabel } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Row } from '../support/layout';

const tones = ['info', 'success', 'warning', 'error'] as const;
const names = { info: 'In review', success: 'Published', warning: 'Needs changes', error: 'Failed' };
const meta = {
  title: 'Feedback/StatusLabel',
  component: StatusLabel,
  args: { children: 'In review', tone: 'info' },
  argTypes: { tone: { control: 'inline-radio', options: tones } },
  parameters: componentDocs('StatusLabel', 'The current state of an item, in words. `tone` sets a `data-tone` attribute, which has no styling yet.'),
} satisfies Meta<typeof StatusLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Tones: Story = { render: () => <Row>{tones.map(tone => <StatusLabel key={tone} tone={tone}>{names[tone]}</StatusLabel>)}</Row> };
