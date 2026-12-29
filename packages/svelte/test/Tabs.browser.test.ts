import {render, screen} from '@testing-library/svelte';
import {userEvent} from 'vitest/browser';
import {describe, expect, test} from 'vitest';
import SettingsTabs from './SettingsTabs.svelte';

const tab = (name: string) => screen.getByRole('tab', {name});
const chosen = () => document.querySelector('[aria-selected="true"]')?.textContent;
const focused = () => document.activeElement?.textContent;

async function start(props = {}) {
  render(SettingsTabs, props);
  await userEvent.click(tab('Profile'));
}

describe('Tabs in a browser', () => {
  test('→ moves to the next tab, chooses it, skips a disabled one and wraps', async () => {
    await start();
    await userEvent.keyboard('{ArrowRight}');
    expect(focused()).toBe('Security');
    expect(chosen()).toBe('Security');
    expect(screen.getByText('Your password.').hidden).toBe(false);
    await userEvent.keyboard('{ArrowRight}');
    expect(chosen()).toBe('Team');
    await userEvent.keyboard('{ArrowRight}');
    expect(chosen()).toBe('Profile');
  });

  test('← goes back, and wraps to the last', async () => {
    await start();
    await userEvent.keyboard('{ArrowLeft}');
    expect(chosen()).toBe('Team');
    expect(focused()).toBe('Team');
    await userEvent.keyboard('{ArrowLeft}');
    expect(chosen()).toBe('Security');
  });

  test('right to left, → goes to the previous tab', async () => {
    await start({dir: 'rtl'});
    await userEvent.keyboard('{ArrowRight}');
    expect(chosen()).toBe('Team');
    await userEvent.keyboard('{ArrowLeft}');
    expect(chosen()).toBe('Profile');
  });

  test('Home and End go to the first and the last', async () => {
    await start({value: 'security'});
    await userEvent.click(tab('Security'));
    await userEvent.keyboard('{End}');
    expect(chosen()).toBe('Team');
    await userEvent.keyboard('{Home}');
    expect(chosen()).toBe('Profile');
  });

  test('Tab leaves the tabs for the panel', async () => {
    await start();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(screen.getByText('Your name and photo.'));
  });
});
