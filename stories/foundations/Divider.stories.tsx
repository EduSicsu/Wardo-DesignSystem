import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Specimen } from '../support/layout';
import { title } from '../support/options';

const meta = {
  title: 'Foundations/Divider',
  component: Divider,
  args: { orientation: 'horizontal', inset: 'none' },
  argTypes: { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] }, inset: { control: 'inline-radio', options: ['none', 'start', 'both'] } },
  parameters: componentDocs('Divider', 'Separates groups of content. A vertical divider needs a flex parent with a height.'),
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: args => <div style={{ display: args.orientation === 'vertical' ? 'flex' : 'flow-root', height: 100 }}><Divider {...args} /></div> };
export const Variants: Story = {
  render: () => <Grid>{(['horizontal', 'vertical'] as const).flatMap(orientation => (['none', 'start', 'both'] as const).map(inset => <Specimen key={`${orientation}-${inset}`} label={`${title(orientation)}, inset ${inset}`}>
    <div style={{ display: orientation === 'vertical' ? 'flex' : 'flow-root', height: 100 }}><Divider orientation={orientation} inset={inset} /></div>
  </Specimen>))}</Grid>,
};
