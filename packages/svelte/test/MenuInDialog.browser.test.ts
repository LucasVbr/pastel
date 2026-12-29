import {render, screen} from '@testing-library/svelte';
import {userEvent} from 'vitest/browser';
import {describe, expect, test, vi} from 'vitest';
import MenuInDialog from './MenuInDialog.svelte';

const dialogs = () => [...document.querySelectorAll('dialog')];
const button = () => screen.getByRole('button', {name: 'Project actions'});
const menu = () => screen.getByRole('menu', {hidden: true});
const tip = () => document.querySelector('[role="tooltip"]') as HTMLElement;

async function ready() {
  render(MenuInDialog);
  await vi.waitFor(() => expect(dialogs()[0].open).toBe(true));
}

describe('A menu with a tooltip, in a dialog, in a browser', () => {
  test('the tooltip describes the menu button and shows on focus', async () => {
    await ready();
    expect(document.getElementById(button().getAttribute('aria-describedby') ?? '')).toBe(tip());
    button().focus();
    await vi.waitFor(() => expect(tip().matches(':popover-open')).toBe(true));
  });

  test('opening the menu hides the tooltip', async () => {
    await ready();
    button().focus();
    await vi.waitFor(() => expect(tip().matches(':popover-open')).toBe(true));
    await userEvent.keyboard('{Enter}');
    await vi.waitFor(() => expect(menu().matches(':popover-open')).toBe(true));
    expect(tip().matches(':popover-open')).toBe(false);
  });

  test('Escape closes the menu only and gives focus back to its button', async () => {
    await ready();
    await userEvent.click(button());
    await vi.waitFor(() => expect(menu().matches(':popover-open')).toBe(true));
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(menu().matches(':popover-open')).toBe(false));
    expect(dialogs()[0].open).toBe(true);
    expect(document.activeElement).toBe(button());
    // Focus is back on the button: its tooltip shows again.
    await vi.waitFor(() => expect(tip().matches(':popover-open')).toBe(true));
  });

  test('an item that opens another dialog gets focus back on the menu button when it closes', async () => {
    await ready();
    await userEvent.click(button());
    await userEvent.click(screen.getByRole('menuitem', {name: 'Edit…'}));
    await vi.waitFor(() => expect(dialogs()[1].matches(':modal')).toBe(true));
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(dialogs()[1].open).toBe(false));
    expect(dialogs()[0].open).toBe(true);
    await vi.waitFor(() => expect(document.activeElement).toBe(button()));
  });
});
