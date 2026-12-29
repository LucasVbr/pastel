import {fireEvent, render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import LoneTab from './LoneTab.svelte';
import SettingsTabs from './SettingsTabs.svelte';

const tab = (name: string) => screen.getByRole('tab', {name});
const panel = (text: string) => screen.getByText(text);

describe('Tabs', () => {
  test('a named tab list, with tabs tied to their panels', () => {
    render(SettingsTabs);
    const list = screen.getByRole('tablist', {name: 'Settings'});
    expect(list.className).toBe('pastel-tabs__list');
    expect(list.parentElement?.className).toBe('pastel-tabs');
    const profile = tab('Profile');
    expect(profile.className).toBe('pastel-tabs__tab');
    expect(profile.getAttribute('type')).toBe('button');
    const content = panel('Your name and photo.');
    expect(profile.getAttribute('aria-controls')).toBe(content.id);
    expect(content.getAttribute('role')).toBe('tabpanel');
    expect(content.getAttribute('aria-labelledby')).toBe(profile.id);
    expect(content.getAttribute('tabindex')).toBe('0');
    expect(content.className).toBe('pastel-tabs__panel');
  });

  test('without a value, the first tab is chosen, and only it is in the tab order', () => {
    render(SettingsTabs);
    expect(tab('Profile').getAttribute('aria-selected')).toBe('true');
    expect(tab('Profile').getAttribute('tabindex')).toBe('0');
    expect(tab('Security').getAttribute('aria-selected')).toBe('false');
    expect(tab('Security').getAttribute('tabindex')).toBe('-1');
    expect(panel('Your name and photo.').hidden).toBe(false);
    expect(panel('Your password.').hidden).toBe(true);
    expect(screen.getByRole('status').textContent).toBe('value=profile');
  });

  test('a disabled first tab is skipped for the default', () => {
    render(SettingsTabs, {firstDisabled: true});
    expect(tab('Security').getAttribute('aria-selected')).toBe('true');
    expect(tab('Profile').hasAttribute('disabled')).toBe(true);
  });

  test('a value given at first is kept', () => {
    render(SettingsTabs, {value: 'team'});
    expect(tab('Team').getAttribute('aria-selected')).toBe('true');
    expect(panel('Your team.').hidden).toBe(false);
  });

  test('a click chooses a tab and updates the bound value', async () => {
    render(SettingsTabs);
    await fireEvent.click(tab('Team'));
    expect(tab('Team').getAttribute('aria-selected')).toBe('true');
    expect(panel('Your team.').hidden).toBe(false);
    expect(panel('Your name and photo.').hidden).toBe(true);
    expect(screen.getByRole('status').textContent).toBe('value=team');
  });

  test('outside of Tabs, it says so', () => {
    expect(() => render(LoneTab)).toThrow('<Tab>, <TabList> and <TabPanel> go inside <Tabs>');
  });
});
