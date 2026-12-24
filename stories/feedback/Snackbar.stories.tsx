import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Snackbar } from '../../src';
import { componentDocs } from '../support/counterparts';
import { noControl } from '../support/options';

const meta = {
  title: 'Feedback/Snackbar',
  component: Snackbar,
  args: { title: 'Document saved' },
  argTypes: { actions: noControl },
  parameters: componentDocs('Snackbar', 'A brief confirmation. The application places it and decides when it goes away.'),
} satisfies Meta<typeof Snackbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithAction: Story = { args: { title: 'Document deleted', actions: <Button size="S" hierarchy="text">Undo</Button> } };
