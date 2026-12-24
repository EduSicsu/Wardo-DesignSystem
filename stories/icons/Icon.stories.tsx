import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, type IconName } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Grid, Row, Specimen } from '../support/layout';

const names = ['plus', 'arrow-right', 'bookmark', 'chevron-down', 'check', 'close', 'search', 'eye', 'eye-off', 'events', 'saved', 'notifications', 'profile', 'home'] satisfies IconName[];
const meta = {
  title: 'Icons/Icon',
  component: Icon,
  args: { name: 'bookmark', width: 24, height: 24 },
  argTypes: { name: { control: 'select', options: names } },
  parameters: componentDocs('Icon', 'The core icon set. Icons take the colour of the text around them and are hidden from screen readers, so label the control that holds them.'),
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Gallery: Story = { render: () => <Grid>{names.map(name => <Specimen key={name} label={name}><Icon name={name} width={24} height={24} /></Specimen>)}</Grid> };
export const Sizes: Story = { render: args => <Row>{[16, 20, 24, 32, 48].map(size => <Icon {...args} key={size} width={size} height={size} />)}</Row> };
