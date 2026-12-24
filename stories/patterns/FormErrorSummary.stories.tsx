import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { FormErrorSummary, TextField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow, Stack } from '../support/layout';

const meta = {
  title: 'Patterns/FormErrorSummary',
  component: FormErrorSummary,
  args: { errors: [{ fieldId: 'summary-name', message: 'Enter your name.' }, { fieldId: 'summary-email', message: 'Enter a valid email address.' }] },
  render: args => <Narrow width="32rem"><Stack>
    <FormErrorSummary {...args} />
    <TextField id="summary-name" label="Name" error="Enter your name." />
    <TextField id="summary-email" label="Email" defaultValue="alex@" error="Enter a valid email address." />
  </Stack></Narrow>,
  parameters: componentDocs('FormErrorSummary', 'Lists everything to fix at the top of a form. Each entry moves focus to its field, and nothing renders when there are no errors.'),
} satisfies Meta<typeof FormErrorSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'Enter a valid email address.' }));
    await expect(canvas.getByLabelText('Email')).toHaveFocus();
  },
};
