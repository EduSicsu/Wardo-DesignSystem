import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, MetadataTag, TextField, WardoProvider } from '../../src';
import { componentDocs } from '../support/counterparts';
import { themes } from '../support/options';

const meta = {
  title: 'Foundations/Themes',
  component: WardoProvider,
  parameters: { ...componentDocs('WardoProvider', 'Wrap the application in `WardoProvider` to choose a theme. Popovers and dialogs pick it up too. The Theme menu in the toolbar uses the same provider for every story.'), controls: { disable: true } },
} satisfies Meta<typeof WardoProvider>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Shows every theme at once, whatever the toolbar says. */
export const AllThemes: Story = {
  render: () => <div className="story-grid">{themes.map(({ value, title }) => <WardoProvider key={value} theme={value} className="story-surface" style={{ padding: '1.25rem', border: '1px solid var(--color-border-default)', borderRadius: '.75rem', display: 'grid', gap: '1rem', justifyItems: 'start' }}>
    <strong style={{ fontFamily: 'var(--font-heading)', fontWeight: 500 }}>{title}</strong>
    <div className="story-row"><Button size="S">Primary</Button><Button size="S" hierarchy="tonal">Tonal</Button></div>
    <MetadataTag tone="brand">Brand</MetadataTag>
    <TextField label="Name" placeholder="Alex Morgan" />
  </WardoProvider>)}</div>,
};
