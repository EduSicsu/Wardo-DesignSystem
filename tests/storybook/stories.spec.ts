import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { themes } from '../../stories/support/options';

interface Entry { id: string; title: string; name: string; type: 'story' | 'docs' }
const index = JSON.parse(readFileSync(new URL('../../storybook-static/index.json', import.meta.url), 'utf8'));
const entries = Object.values(index.entries) as Entry[];
const stories = entries.filter(entry => entry.type === 'story');

/** Loads a story and waits for its play function, collecting anything it threw or logged as an error. */
async function render(page: Page, story: Entry, globals: string) {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  // Storybook logs a failed play function here. The browser's own favicon request is not part of the story.
  page.on('console', message => { if (message.type() === 'error' && !message.location().url.endsWith('/favicon.ico')) errors.push(message.text()); });
  await page.addInitScript(() => {
    type Channel = { on: (event: string, listener: () => void) => void };
    let channel: Channel | undefined;
    Object.defineProperty(window, '__STORYBOOK_ADDONS_CHANNEL__', {
      configurable: true,
      get: () => channel,
      set: (value: Channel) => { channel = value; value.on('storyFinished', () => { document.documentElement.dataset.storyFinished = 'true'; }); },
    });
  });
  await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=${globals}`);
  // A story can finish with status "success" after its play function threw, so the errors decide the result.
  await expect(page.locator('html')).toHaveAttribute('data-story-finished', 'true', { timeout: 15_000 });
  expect(errors).toEqual([]);
}

for (const story of stories) {
  test(`${story.title} / ${story.name}`, async ({ page }) => {
    await render(page, story, 'theme:wardo-light');
  });
}
for (const { value } of themes) {
  test(`toolbar applies ${value}`, async ({ page }) => {
    const story = stories.find(entry => entry.id === 'overlays-dialog--open')!;
    await render(page, story, `theme:${value};direction:rtl`);
    await expect(page.locator('.story-surface')).toHaveAttribute('data-wardo-theme', value);
    await expect(page.locator('.story-surface')).toHaveAttribute('dir', 'rtl');
    // The dialog renders in a portal, so it must receive the theme separately.
    await expect(page.locator('.wardo-modal-overlay')).toHaveAttribute('data-wardo-theme', value);
  });
}
