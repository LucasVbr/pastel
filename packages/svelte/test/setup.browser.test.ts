import {expect, test} from 'vitest';

test('runs in a real browser, with modals and popovers', () => {
  expect(typeof document.createElement('dialog').showModal).toBe('function');
  expect(typeof document.createElement('div').showPopover).toBe('function');
});
