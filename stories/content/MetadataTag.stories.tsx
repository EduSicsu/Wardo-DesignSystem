import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, MetadataTag } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Row, Specimen, Stack } from '../support/layout';
import { noControl, sizeControl, sizes, title } from '../support/options';

const tones = ['neutral', 'brand', 'success', 'warning', 'error', 'info', 'inverse'] as const;
const appearances = ['filled', 'outlined', 'elevated'] as const;
const meta = {
  title: 'Content/MetadataTag',
  component: MetadataTag,
  args: { children: 'Design system', tone: 'neutral', appearance: 'filled' },
  argTypes: { size: sizeControl, tone: { control: 'select', options: tones }, appearance: { control: 'inline-radio', options: appearances }, leadingIcon: noControl },
  parameters: componentDocs('MetadataTag', 'A read-only label, such as a topic or a type.'),
} satisfies Meta<typeof MetadataTag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const TonesByAppearance: Story = {
  render: () => <Stack>{appearances.map(appearance => <Specimen key={appearance} label={title(appearance)}><Row>{tones.map(tone => <MetadataTag key={tone} tone={tone} appearance={appearance}>{title(tone)}</MetadataTag>)}</Row></Specimen>)}</Stack>,
};
export const Sizes: Story = { render: args => <Row>{sizes.map(size => <MetadataTag {...args} key={size} size={size}>{size}</MetadataTag>)}</Row> };
export const WithIcon: Story = { args: { leadingIcon: <Icon name="bookmark" />, tone: 'brand' } };
