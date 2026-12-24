import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    // The library config externalises React for publishing; the demo config bundles it like an app.
    options: { builder: { viteConfigPath: 'vite.demo.config.ts' } },
  },
  core: { disableTelemetry: true },
  storySorts: [
    {
      order: [
        'Introduction', 'Component inventory', 'Foundations', 'Actions', 'Menus', 'Inputs', 'Selection', 'Chips',
        'Navigation', 'Feedback', 'Overlays', 'Content', 'Data display', 'Patterns', 'Icons', 'Reference screens',
      ],
    },
  ],
};
export default config;
