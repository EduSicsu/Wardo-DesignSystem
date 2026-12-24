import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ProviderButton } from '../../src';
import { componentDocs } from '../support/counterparts';
import { Row } from '../support/layout';

const meta = {
  title: 'Actions/ProviderButton',
  component: ProviderButton,
  args: { provider: 'google', purpose: 'sign-in', onClick: fn() },
  parameters: componentDocs('ProviderButton', 'Apple and Google sign-in and payment entry points. It only calls back: the application runs the provider flow.'),
} satisfies Meta<typeof ProviderButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllProviders: Story = {
  render: args => <Row>{(['sign-in', 'pay'] as const).flatMap(purpose => (['apple', 'google'] as const).map(provider => <ProviderButton {...args} key={`${purpose}-${provider}`} purpose={purpose} provider={provider} />))}</Row>,
};
export const Disabled: Story = { args: { disabled: true } };
