import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { DataTable, StatusLabel, type TableColumn } from '../../src';
import { componentDocs } from '../support/counterparts';

interface Project { id: string; name: string; budget: number; active: boolean }
const rows: Project[] = [
  { id: 'a', name: 'Atlas', budget: 80, active: true }, { id: 'b', name: 'Birch', budget: 20, active: false }, { id: 'c', name: 'Cedar', budget: 55, active: true },
];
const columns: TableColumn<Project>[] = [
  { id: 'name', label: 'Project', render: row => row.name, sortValue: row => row.name },
  { id: 'budget', label: 'Budget', render: row => `€${row.budget}`, sortValue: row => row.budget },
  { id: 'status', label: 'Status', render: row => <StatusLabel tone={row.active ? 'success' : 'info'}>{row.active ? 'Active' : 'Paused'}</StatusLabel> },
];
const meta = {
  title: 'Data display/DataTable',
  component: DataTable<Project>,
  args: { caption: 'Project budgets', columns, rows, rowKey: row => row.id },
  parameters: { ...componentDocs('DataTable', 'A table that sorts by any column with a `sortValue`. It scrolls sideways when space is tight.'), controls: { include: ['caption', 'emptyMessage'] } },
} satisfies Meta<typeof DataTable<Project>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Sorted: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Budget/ }));
    await expect(canvas.getAllByRole('row')[1]).toHaveTextContent('Birch');
  },
};
export const Empty: Story = { args: { rows: [], emptyMessage: 'No projects yet' } };
