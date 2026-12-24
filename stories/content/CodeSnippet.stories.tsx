import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeBlock, CodeCopyFeedback, CodeSnippet } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Stack } from '../support/layout';

const code = '<Button hierarchy="primary">Continue</Button>';
const meta = {
  title: 'Content/CodeSnippet',
  component: CodeSnippet,
  subcomponents: { CodeBlock, CodeCopyFeedback },
  args: { code, language: 'tsx', label: 'Button usage' },
  parameters: componentDocs('CodeSnippet', 'Code with a copy button. CodeBlock is the code alone, and CodeCopyFeedback is the message after copying.'),
} satisfies Meta<typeof CodeSnippet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Block: Story = { render: () => <CodeBlock code={code} language="tsx" label="Button usage" /> };
export const InverseBlock: Story = { render: () => <CodeBlock code={code} language="tsx" label="Button usage, inverse" inverse /> };
export const CopyFeedback: Story = { render: () => <Stack><CodeCopyFeedback copied /><CodeCopyFeedback copied={false} error /></Stack> };
