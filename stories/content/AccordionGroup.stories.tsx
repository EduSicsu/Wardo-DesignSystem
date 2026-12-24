import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Accordion, AccordionGroup } from '../../src';
import { componentDocs } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Content/AccordionGroup',
  component: AccordionGroup,
  args: {
    mode: 'single', defaultOpenItems: ['0'], onOpenItemsChange: fn(),
    // Items must be direct children, because the group assigns each one its id.
    children: [
      <Accordion key="what" title="What is Wardo?">A shared visual language.</Accordion>,
      <Accordion key="themes" title="How do themes work?">Choose one in the toolbar above.</Accordion>,
      <Accordion key="keyboard" title="Can I use the keyboard?">Yes. Tab, Enter and Space all work.</Accordion>,
    ],
  },
  argTypes: { children: noControl },
  parameters: componentDocs('AccordionGroup', 'Links accordions together. In `single` mode, opening one closes the others.'),
} satisfies Meta<typeof AccordionGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SingleOpen: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'How do themes work?' }));
    await expect(args.onOpenItemsChange).toHaveBeenCalledWith(['1']);
  },
};
export const MultipleOpen: Story = { args: { mode: 'multiple', defaultOpenItems: ['0', '2'] } };
