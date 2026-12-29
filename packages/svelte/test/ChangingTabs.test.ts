import {fireEvent, render, screen} from '@testing-library/svelte';
import {describe, expect, test, vi} from 'vitest';
import ChangingTabs from './ChangingTabs.svelte';

const tabbable = () =>
  [...document.querySelectorAll('[role="tab"][tabindex="0"]:not(:disabled)')].map(
    (tab) => tab.textContent,
  );
const shown = () =>
  [...document.querySelectorAll('[role="tabpanel"]:not([hidden])')].map(
    (panel) => panel.textContent,
  );

describe('Tabs that change', () => {
  test('a value that names no tab falls back to the first tab that can be chosen', async () => {
    const {rerender} = render(ChangingTabs, {value: 'security'});
    await rerender({value: 'nope'});
    expect(tabbable()).toEqual(['Profile']);
    expect(shown()).toEqual(['Your name and photo.']);
    expect(screen.getByRole('status').textContent).toBe('value=profile');
  });

  test('a disabled tab given as the value is not chosen', () => {
    render(ChangingTabs, {value: 'billing'});
    expect(tabbable()).toEqual(['Profile']);
    expect(shown()).toEqual(['Your name and photo.']);
  });

  test('when the chosen tab is disabled later, another one is chosen', async () => {
    const {rerender} = render(ChangingTabs, {value: 'security'});
    expect(tabbable()).toEqual(['Security']);
    await rerender({value: 'security', securityDisabled: true});
    expect(tabbable()).toEqual(['Profile']);
    expect(shown()).toEqual(['Your name and photo.']);
  });

  test('when the chosen tab goes away, another one is chosen', async () => {
    const {rerender} = render(ChangingTabs, {value: 'security'});
    await rerender({value: 'security', showSecurity: false});
    expect(tabbable()).toEqual(['Profile']);
    expect(shown()).toEqual(['Your name and photo.']);
  });

  test('an onclick on a tab and an onkeydown on the list are still called', async () => {
    const onclick = vi.fn();
    const onkeydown = vi.fn();
    render(ChangingTabs, {onclick, onkeydown});
    await fireEvent.click(screen.getByRole('tab', {name: 'Profile'}));
    await fireEvent.keyDown(screen.getByRole('tab', {name: 'Profile'}), {key: 'a'});
    expect(onclick).toHaveBeenCalledOnce();
    expect(onkeydown).toHaveBeenCalledOnce();
  });
});
