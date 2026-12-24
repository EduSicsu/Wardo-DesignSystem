import type { Preview } from '@storybook/react-vite';
import { I18nProvider } from 'react-aria-components';
import '@fontsource-variable/geologica';
import '@fontsource-variable/source-serif-4';
import '../src/styles/styles.css';
import './preview.css';
import { WardoProvider, type WardoTheme } from '../src';
import { themes } from '../stories/support/options';

const preview: Preview = {
  tags: ['autodocs'],
  initialGlobals: { theme: 'wardo-light', direction: 'ltr' },
  globalTypes: {
    theme: {
      description: 'Wardo token theme',
      toolbar: { title: 'Theme', icon: 'paintbrush', dynamicTitle: true, items: themes.map(({ value, title }) => ({ value, title })) },
    },
    direction: {
      description: 'Layout direction',
      toolbar: {
        title: 'Direction', icon: 'transfer', dynamicTitle: true,
        items: [{ value: 'ltr', title: 'Left to right' }, { value: 'rtl', title: 'Right to left' }],
      },
    },
  },
  parameters: {
    layout: 'fullscreen',
    // The Wardo theme owns the canvas colour, so Storybook's own background switcher would only hide it.
    backgrounds: { disable: true },
    controls: { expanded: true, sort: 'requiredFirst' },
    a11y: { test: 'todo' },
  },
  decorators: [
    (Story, { globals, viewMode, parameters }) => (
      <I18nProvider locale={globals.direction === 'rtl' ? 'he-IL' : 'en-US'}>
        <WardoProvider
          theme={globals.theme as WardoTheme}
          dir={globals.direction}
          className="story-surface"
          data-view={viewMode}
          data-padded={parameters.surface !== 'bare'}
        >
          <Story />
        </WardoProvider>
      </I18nProvider>
    ),
  ],
};
export default preview;
