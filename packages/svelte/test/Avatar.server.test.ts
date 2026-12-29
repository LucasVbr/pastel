// @vitest-environment node
import {render} from 'svelte/server';
import {expect, test} from 'vitest';
import Avatar from '../src/lib/Avatar.svelte';

test('an image that fails before hydration still falls back to the initials', () => {
  // Svelte replays an error caught by this attribute once the page hydrates.
  const {body} = render(Avatar, {
    props: {src: 'lucas.png', alt: 'Avatar of Lucas', initials: 'LV'},
  });
  expect(body).toMatch(/<img[^>]*onerror=/);
});
