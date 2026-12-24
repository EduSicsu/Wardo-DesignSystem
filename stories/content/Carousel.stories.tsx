import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Carousel, CarouselItem, ContentCard } from '../../src';
import { componentDocs } from '../support/counterparts';

const meta = {
  title: 'Content/Carousel',
  component: Carousel,
  subcomponents: { CarouselItem },
  args: {
    label: 'Design directions',
    items: ['Warm and clear', 'Bold and expressive', 'Quiet and precise'].map((heading, index) => ({ id: String(index), label: heading, content: <ContentCard heading={heading}><p>Direction {index + 1} of 3.</p></ContentCard> })),
  },
  parameters: componentDocs('Carousel', 'Shows one item at a time, moved only by the person. CarouselItem is the single slide.'),
} satisfies Meta<typeof Carousel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next slide' }));
    await expect(canvas.getByText('2 of 3')).toBeVisible();
  },
};
export const Empty: Story = { args: { items: [] } };
export const SingleItem: Story = { render: () => <CarouselItem label="Warm and clear"><ContentCard heading="Warm and clear" /></CarouselItem> };
