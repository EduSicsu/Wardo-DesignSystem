import { expect, screen } from 'storybook/test';
import type { userEvent as UserEvent, within } from 'storybook/test';

interface Context { canvas: ReturnType<typeof within>; userEvent: ReturnType<typeof UserEvent.setup> }
/** Opens the story's first button menu, which renders in a portal outside the canvas element. */
export async function openMenu({ canvas, userEvent }: Context) {
  await userEvent.click(canvas.getAllByRole('button')[0]);
  await expect(await screen.findByRole('menu')).toBeVisible();
}
