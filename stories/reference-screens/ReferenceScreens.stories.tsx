import type { Meta, StoryObj } from '@storybook/react-vite';
import '../../src/examples/examples.css';
import { MessagingMobileExample, MessagingWebExample, ReviewsMobileExample, ReviewsWebExample, UpcomingMobileExample, UpcomingWebExample } from '../../src/examples';

const meta = {
  title: 'Reference screens/Examples',
  parameters: {
    surface: 'bare',
    controls: { disable: true },
    docs: {
      description: { component: 'Example screens from `@wardo/design-system/examples`. They show components working together and are not counted as app components.' },
      story: { inline: false, height: '720px' },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const UpcomingMobile: Story = { render: () => <UpcomingMobileExample /> };
export const UpcomingWeb: Story = { render: () => <UpcomingWebExample /> };
export const ReviewsMobile: Story = { render: () => <ReviewsMobileExample /> };
export const ReviewsWeb: Story = { render: () => <ReviewsWebExample /> };
export const MessagingMobile: Story = { render: () => <MessagingMobileExample /> };
export const MessagingWeb: Story = { render: () => <MessagingWebExample /> };
