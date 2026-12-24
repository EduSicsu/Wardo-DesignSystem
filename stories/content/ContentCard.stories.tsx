import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContentCard, Link } from '../../src';
import { componentDocs } from '../support/counterparts';
import { landscape } from '../support/fixtures';
import { Grid, Narrow } from '../support/layout';
import { noControl, sizeControl, sizes, title } from '../support/options';

const meta = {
  title: 'Content/ContentCard',
  component: ContentCard,
  args: { heading: 'Make it yours', children: <p>A foundation that adapts to the work.</p>, footer: <Link href="#start">Get started</Link>, appearance: 'outlined' },
  argTypes: { size: sizeControl, appearance: { control: 'inline-radio', options: ['filled', 'outlined', 'elevated'] }, children: noControl, footer: noControl, media: noControl },
  parameters: componentDocs('ContentCard', 'Groups a heading, content and an optional footer or image.'),
} satisfies Meta<typeof ContentCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const Appearance: Story = { render: args => <Grid>{(['filled', 'outlined', 'elevated'] as const).map(appearance => <ContentCard {...args} key={appearance} appearance={appearance} heading={title(appearance)} />)}</Grid> };
export const WithMedia: Story = { args: { media: <img src={landscape} alt="Hills at sunset" /> }, decorators: [Story => <Narrow><Story /></Narrow>] };
export const Sizes: Story = { render: args => <Grid>{sizes.slice(0, 5).map(size => <ContentCard {...args} key={size} size={size} heading={`Size ${size}`} />)}</Grid> };
