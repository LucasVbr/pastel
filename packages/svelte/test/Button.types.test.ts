import type {ComponentProps} from 'svelte';
import {expect, test} from 'vitest';
import type Button from '../src/lib/Button.svelte';

type Props = ComponentProps<typeof Button>;

// Checked by `npm run check`: an icon button must have a name.
test('an icon button needs an aria-label', () => {
  const named: Props = {icon: true, 'aria-label': 'Close'};
  // @ts-expect-error an icon button without aria-label
  const unnamed: Props = {icon: true};
  const text: Props = {variant: 'primary'};
  expect([named, unnamed, text]).toHaveLength(3);
});
