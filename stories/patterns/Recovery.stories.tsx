import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Recovery, type RecoveryScenario } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Specimen } from '../support/layout';
import { title } from '../support/options';

const scenarios: RecoveryScenario[] = ['first-use', 'no-results', 'error', 'offline', 'partial-failure', 'refreshing', 'long-running'];
const meta = {
  title: 'Patterns/Recovery',
  component: Recovery,
  args: { scenario: 'error', primaryAction: { label: 'Try again', onAction: fn() } },
  argTypes: { scenario: { control: 'select', options: scenarios } },
  parameters: componentDocs('Recovery', 'What to show when there is nothing to show. Each scenario has default wording that you can replace.'),
} satisfies Meta<typeof Recovery>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Scenarios: Story = {
  render: () => <Grid>{scenarios.map(scenario => <Specimen key={scenario} label={title(scenario)}><Recovery scenario={scenario} progress={scenario === 'long-running' ? 42 : undefined} /></Specimen>)}</Grid>,
};
export const TwoActions: Story = { args: { scenario: 'no-results', primaryAction: { label: 'Clear filters', onAction: fn() }, secondaryAction: { label: 'Browse all', onAction: fn() } } };
