import {render, screen} from '@testing-library/svelte';
import {userEvent} from 'vitest/browser';
import {describe, expect, test, vi} from 'vitest';
import TipButton from './TipButton.svelte';

const tip = () => document.querySelector('[role="tooltip"]') as HTMLElement;
const button = () => screen.getByRole('button', {name: 'Settings'});
const shown = () => tip().matches(':popover-open');
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('Tooltip in a browser', () => {
  test('shows on focus and hides on blur', async () => {
    render(TipButton, {style: 'padding: 60px'});
    button().focus();
    await vi.waitFor(() => expect(shown()).toBe(true));
    screen.getByRole('button', {name: 'Elsewhere'}).focus();
    await vi.waitFor(() => expect(shown()).toBe(false));
  });

  test('shows after a short pause on hover, hides when the pointer leaves', async () => {
    render(TipButton, {style: 'padding: 60px'});
    await userEvent.hover(button());
    await wait(100);
    expect(shown()).toBe(false);
    await vi.waitFor(() => expect(shown()).toBe(true));
    await userEvent.unhover(button());
    await vi.waitFor(() => expect(shown()).toBe(false));
  });

  test('Escape hides it', async () => {
    render(TipButton, {style: 'padding: 60px'});
    button().focus();
    await vi.waitFor(() => expect(shown()).toBe(true));
    await userEvent.keyboard('{Escape}');
    expect(shown()).toBe(false);
    expect(document.activeElement).toBe(button());
  });

  test('in a dialog, Escape hides the tooltip and leaves the dialog open', async () => {
    render(TipButton, {inDialog: true});
    const dialog = document.querySelector('dialog') as HTMLDialogElement;
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    button().focus();
    await vi.waitFor(() => expect(shown()).toBe(true));
    await userEvent.keyboard('{Escape}');
    await wait(50);
    expect(shown()).toBe(false);
    expect(dialog.open).toBe(true);
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(dialog.open).toBe(false));
  });

  test('sits above its element, centered', async () => {
    render(TipButton, {style: 'padding: 80px'});
    button().focus();
    await vi.waitFor(() => expect(shown()).toBe(true));
    const target = button().getBoundingClientRect();
    const box = tip().getBoundingClientRect();
    expect(box.bottom).toBeLessThanOrEqual(target.top);
    expect(Math.abs(box.left + box.width / 2 - (target.left + target.width / 2))).toBeLessThan(1);
  });

  test('goes below when there is no room above', async () => {
    render(TipButton, {style: 'position: fixed; top: 0; left: 100px'});
    button().focus();
    await vi.waitFor(() => expect(shown()).toBe(true));
    expect(tip().getBoundingClientRect().top).toBeGreaterThanOrEqual(
      button().getBoundingClientRect().bottom,
    );
  });
});
