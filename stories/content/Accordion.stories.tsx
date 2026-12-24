import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Accordion, Icon } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';
import { noControl, sizeControl, sizes, title } from '../support/options';

const meta = {
  title: 'Content/Accordion',
  component: Accordion,
  args: { title: 'What is Wardo?', children: 'A shared visual language for digital products.', onExpandedChange: fn() },
  argTypes: { size: sizeControl, leadingIcon: noControl, trailingIcon: noControl, selection: noControl },
  parameters: componentDocs('Accordion', 'Shows or hides one section. The package also exports it as DisclosurePanel.'),
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onExpandedChange).toHaveBeenCalledWith(true);
    await expect(canvas.getByText('A shared visual language for digital products.')).toBeVisible();
  },
};
export const Presentations: Story = {
  render: args => <Stack>{(['plain', 'inset', 'outlined'] as const).map(presentation => <Accordion {...args} key={presentation} presentation={presentation} title={title(presentation)} defaultExpanded style={{ width: '100%' }} />)}</Stack>,
};
export const WithSubtitleAndIcon: Story = { args: { subtitle: 'Two minutes to read', leadingIcon: <Icon name="bookmark" /> } };
export const IndicatorAtStart: Story = { args: { indicatorPosition: 'start' } };
export const Sizes: Story = { render: args => <Stack>{sizes.slice(0, 5).map(size => <Accordion {...args} key={size} size={size} title={`Size ${size}`} style={{ width: '100%' }} />)}</Stack> };
export const Disabled: Story = { args: { disabled: true } };
