import {render} from 'svelte/server';
import {expect, test} from 'vitest';
import SettingsTabs from './SettingsTabs.svelte';

test('on the server, the first tab is chosen and its panel shown', () => {
  // Svelte marks its blocks with comments: leave them out.
  const body = render(SettingsTabs)
    .body.replace(/<!--[^>]*-->/g, '')
    .replace(/>\s+</g, '><');
  expect(body).toMatch(/<button[^>]*aria-selected="true"[^>]*>Profile<\/button>/);
  expect(body).toMatch(/<div[^>]*role="tabpanel"(?![^>]*hidden)[^>]*>Your name and photo\.<\/div>/);
  expect(body).toMatch(/<div[^>]*role="tabpanel"[^>]*hidden[^>]*>Your password\.<\/div>/);
});
