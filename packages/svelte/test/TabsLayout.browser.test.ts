import '@lucasvbr/pastel-tokens';
import '@lucasvbr/pastel-css';
import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import SettingsTabs from './SettingsTabs.svelte';

describe('Tabs with the Pastel styles', () => {
  test('the chosen tab keeps its whole line, and the row does not scroll up and down', () => {
    render(SettingsTabs);
    const list = screen.getByRole('tablist');
    expect(list.scrollHeight).toBeLessThanOrEqual(list.clientHeight);
    const tab = screen.getByRole('tab', {name: 'Profile'}).getBoundingClientRect();
    expect(tab.bottom).toBeLessThanOrEqual(list.getBoundingClientRect().bottom);
  });
});
