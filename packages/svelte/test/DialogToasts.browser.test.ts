import '@lucasvbr/pastel-tokens';
import '@lucasvbr/pastel-css';
import {render, screen} from '@testing-library/svelte';
import {userEvent} from 'vitest/browser';
import {beforeEach, describe, expect, test, vi} from 'vitest';
import {dismissToast} from '../src/lib/toast.svelte.ts';
import DialogWithToasts from './DialogWithToasts.svelte';

const dialog = () => document.querySelector('dialog') as HTMLDialogElement;
const inner = () => document.querySelectorAll('dialog')[1] as HTMLDialogElement;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const toastsIn = (root: Element) =>
  [...root.querySelectorAll('.pastel-toast')].map((t) => t.textContent?.trim());
const outside = () =>
  document.querySelector(
    'body > div > .pastel-toaster, .pastel-toaster:not(dialog *)',
  ) as HTMLElement;

beforeEach(() => dismissToast());

describe('Toasts and dialogs in a browser', () => {
  test('a toast sent while a dialog is open shows in the dialog, is read and can be closed', async () => {
    render(DialogWithToasts);
    await userEvent.click(screen.getByRole('button', {name: 'Open'}));
    await vi.waitFor(() => expect(dialog().matches(':modal')).toBe(true));
    await userEvent.click(screen.getByRole('button', {name: 'Save'}));
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual(['Saved.']));
    expect(dialog().querySelector('[role="status"]')?.textContent).toContain('Saved.');
    expect(toastsIn(outside())).toEqual([]);
    await userEvent.click(screen.getByRole('button', {name: 'Dismiss'}));
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual([]));
    expect(dialog().open).toBe(true);
  });

  test('toasts move into the dialog when it opens, and back when it closes', async () => {
    render(DialogWithToasts);
    await userEvent.click(screen.getByRole('button', {name: 'Toast before'}));
    await vi.waitFor(() => expect(toastsIn(outside())).toEqual(['Before.']));
    await userEvent.click(screen.getByRole('button', {name: 'Open'}));
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual(['Before.']));
    expect(toastsIn(outside())).toEqual([]);
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(dialog().open).toBe(false));
    await vi.waitFor(() => expect(toastsIn(outside())).toEqual(['Before.']));
  });

  test('Escape on a toast in the dialog closes the toast only', async () => {
    render(DialogWithToasts);
    await userEvent.click(screen.getByRole('button', {name: 'Open'}));
    await vi.waitFor(() => expect(dialog().matches(':modal')).toBe(true));
    await userEvent.click(screen.getByRole('button', {name: 'Save'}));
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual(['Saved.']));
    screen.getByRole('button', {name: 'Dismiss'}).focus();
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual([]));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(dialog().open).toBe(true);
  });

  test('in nested dialogs, only the one on top shows the toasts', async () => {
    render(DialogWithToasts);
    await userEvent.click(screen.getByRole('button', {name: 'Open'}));
    await userEvent.click(screen.getByRole('button', {name: 'Open inner'}));
    await vi.waitFor(() => expect(inner().matches(':modal')).toBe(true));
    await userEvent.click(screen.getByRole('button', {name: 'Inner save'}));
    await vi.waitFor(() => expect(toastsIn(inner())).toEqual(['Inner.']));
    expect(document.querySelectorAll('.pastel-toast')).toHaveLength(1);
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(inner().open).toBe(false));
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual(['Inner.']));
    expect(document.querySelectorAll('.pastel-toast')).toHaveLength(1);
  });

  test('a toast with a duration keeps time left on the page after a dialog', async () => {
    render(DialogWithToasts);
    await userEvent.click(screen.getByRole('button', {name: 'Toast timed'}));
    await wait(500);
    await userEvent.click(screen.getByRole('button', {name: 'Open'}));
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual(['Timed.']));
    await wait(1200);
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(toastsIn(outside())).toEqual(['Timed.']));
    await wait(600);
    expect(toastsIn(outside())).toEqual(['Timed.']);
    await vi.waitFor(() => expect(toastsIn(outside())).toEqual([]), {timeout: 1500});
  });

  test('toasts already shown stay in the corner while the dialog opens', async () => {
    render(DialogWithToasts);
    await userEvent.click(screen.getByRole('button', {name: 'Toast before'}));
    await userEvent.click(screen.getByRole('button', {name: 'Open'}));
    await vi.waitFor(() => expect(toastsIn(dialog())).toEqual(['Before.']));
    const box = dialog().querySelector('.pastel-toast')?.getBoundingClientRect();
    expect(box?.bottom).toBeGreaterThan(window.innerHeight - 80);
  });
});
