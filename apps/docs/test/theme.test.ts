import {expect, test} from 'vitest';
import {applyTheme} from '../src/theme.ts';

const root = document.documentElement;

test('light and dark set data-theme', () => {
  applyTheme(root, 'dark');
  expect(root.dataset.theme).toBe('dark');
  applyTheme(root, 'light');
  expect(root.dataset.theme).toBe('light');
});

test('system removes data-theme', () => {
  applyTheme(root, 'dark');
  applyTheme(root, 'system');
  expect(root.hasAttribute('data-theme')).toBe(false);
});
