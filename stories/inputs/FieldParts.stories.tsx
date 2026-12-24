import type { Meta, StoryObj } from '@storybook/react-vite';
import { FieldChrome, FieldContent, FieldSupportingText, Icon } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Narrow } from '../support/layout';

const meta = {
  title: 'Inputs/Field parts',
  component: FieldChrome,
  subcomponents: { FieldContent, FieldSupportingText },
  parameters: componentDocs('FieldChrome', 'The pieces TextField is made from: FieldChrome, FieldContent and FieldSupportingText. When you use them directly, you supply the label and the `aria-describedby` link.'),
} satisfies Meta<typeof FieldChrome>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Composed: Story = {
  render: () => <Narrow><div className="wardo-field" data-wardo-size="M" data-wardo-condition="normal">
    <label htmlFor="handle">Handle</label>
    <FieldChrome leadingIcon={<Icon name="profile" />}><FieldContent id="handle" placeholder="wardo" aria-describedby="handle-help" /></FieldChrome>
    <FieldSupportingText id="handle-help">Letters and numbers only.</FieldSupportingText>
  </div></Narrow>,
};
