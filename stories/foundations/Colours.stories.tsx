import type { Meta, StoryObj } from '@storybook/react-vite';
import tokensCss from '../../src/styles/tokens.css?raw';
import { title } from '../support/options';

// Read from the generated stylesheet, so new tokens appear here after `npm run tokens`.
const themeBlock = tokensCss.split('[data-wardo-theme="wardo-light" i] {')[1].split('}')[0];
const names = [...new Set([...themeBlock.matchAll(/--color-([a-z0-9-]+):/g)].map(match => match[1]))];
const groups = [...new Set(names.map(name => name.split('-')[0]))].map(group => [group, names.filter(name => name.split('-')[0] === group)] as const);

const meta = {
  title: 'Foundations/Colours',
  parameters: {
    controls: { disable: true },
    docs: { description: { component: 'The semantic colours that change with the theme. Switch theme in the toolbar to see each one update.' } },
  },
} satisfies Meta;
export default meta;

export const SemanticColours: StoryObj = {
  render: () => <>{groups.map(([group, tokens]) => <section key={group} style={{ marginBlockEnd: '2rem' }}>
    <h2 style={{ font: '500 1.25rem/1.3 var(--font-heading)', margin: '0 0 1rem' }}>{title(group)}</h2>
    <div className="story-grid">{tokens.map(name => <div key={name}>
      <div style={{ height: '4rem', borderRadius: '.5rem', border: '1px solid var(--color-border-default)', background: `var(--color-${name})` }} />
      <code style={{ display: 'block', marginBlockStart: '.5rem', fontSize: '.75rem', overflowWrap: 'anywhere' }}>--color-{name}</code>
    </div>)}</div>
  </section>)}</>,
};
