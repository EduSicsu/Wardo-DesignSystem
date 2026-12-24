import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { SearchField } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Narrow } from '../support/layout';
import { conditionControl, noControl, sizeControl } from '../support/options';

const meta = {
  title: 'Inputs/SearchField',
  component: SearchField,
  args: { label: 'Find a component', placeholder: 'Search the library', onClear: fn() },
  argTypes: { size: sizeControl, condition: conditionControl, leadingIcon: noControl, trailingAction: noControl },
  parameters: componentDocs('SearchField', 'A search input with a clear button. Presentations adapt it to toolbars and navigation, where the label is visually hidden.'),
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [Story => <Narrow><Story /></Narrow>] };
export const ClearsQuery: Story = {
  args: { defaultValue: 'button' },
  decorators: [Story => <Narrow><Story /></Narrow>],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Clear search' }));
    await expect(canvas.getByRole('searchbox')).toHaveValue('');
    await expect(args.onClear).toHaveBeenCalled();
  },
};
export const Presentations: Story = {
  render: args => <Grid>{(['field', 'toolbar-top', 'toolbar-bottom', 'navigation'] as const).map(presentation => <SearchField {...args} key={presentation} label={`Search, ${presentation}`} placeholder={presentation} presentation={presentation} />)}</Grid>,
};
export const Disabled: Story = { args: { disabled: true, defaultValue: 'button' }, decorators: [Story => <Narrow><Story /></Narrow>] };
