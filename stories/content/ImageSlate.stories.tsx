import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { ImageSlate } from '../../src';
import { componentDocs } from '../support/counterparts';
import { landscape } from '../support/fixtures';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Content/ImageSlate',
  component: ImageSlate,
  args: { src: landscape, alt: 'Hills at sunset', caption: 'Hills at sunset' },
  decorators: [Story => <Narrow><Story /></Narrow>],
  parameters: componentDocs('ImageSlate', 'An image with an optional caption. Pass `onSelectedChange` to make it selectable.'),
} satisfies Meta<typeof ImageSlate>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Selectable: Story = {
  render: function Render(args) {
    const [selected, setSelected] = useState(false);
    return <ImageSlate {...args} selected={selected} onSelectedChange={setSelected} />;
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  },
};
