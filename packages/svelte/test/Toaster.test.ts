import {fireEvent, render, screen} from '@testing-library/svelte';
import {flushSync} from 'svelte';
import {afterEach, beforeEach, describe, expect, test, vi} from 'vitest';
import Toaster from '../src/lib/Toaster.svelte';
import ToastInEffect from './ToastInEffect.svelte';
import {dismissToast, enterModal, leaveModal, toast} from '../src/lib/toast.svelte.ts';

const show = (fn: () => string) => {
  const id = fn();
  flushSync();
  return id;
};
const advance = (ms: number) => {
  vi.advanceTimersByTime(ms);
  flushSync();
};
const section = () => screen.getByRole('region', {name: 'Notifications'});
// The toaster lets the pointer through: only the toasts themselves are hovered.
const hover = (toast: Element) => fireEvent.pointerOver(toast);
const leave = (toast: Element) => fireEvent.pointerOut(toast, {relatedTarget: document.body});
const shown = () => section().querySelector('.pastel-toast') as HTMLElement;

beforeEach(() => {
  vi.useFakeTimers();
  dismissToast();
});
afterEach(() => vi.useRealTimers());

describe('Toaster', () => {
  test('both live regions exist before any toast', () => {
    render(Toaster);
    expect(section().className).toBe('pastel-toaster');
    expect(screen.getByRole('status').children).toHaveLength(0);
    expect(screen.getByRole('alert').children).toHaveLength(0);
  });

  test('takes another name', () => {
    render(Toaster, {label: 'Avis'});
    expect(screen.getByRole('region', {name: 'Avis'})).toBeTruthy();
  });

  test('an info goes in the polite region, a danger in the alert region', () => {
    render(Toaster);
    show(() => toast('Saved.'));
    show(() => toast.danger('Failed.', {title: 'Payment declined'}));
    const polite = screen.getByRole('status');
    expect(polite.textContent).toContain('Saved.');
    const urgent = screen.getByRole('alert');
    expect(urgent.textContent).toContain('Failed.');
    expect(urgent.querySelector('.pastel-alert__title')?.textContent).toBe('Payment declined');
  });

  test('a toast is an alert in its tone', () => {
    render(Toaster);
    show(() => toast.success('Sent.'));
    const item = screen.getByRole('status').firstElementChild as HTMLElement;
    expect(item.localName).toBe('div');
    expect(item.className).toBe('pastel-alert pastel-alert--success pastel-toast');
  });

  test('disappears after 5 seconds; a danger stays', () => {
    render(Toaster);
    show(() => toast('Saved.'));
    show(() => toast.danger('Failed.'));
    advance(4999);
    expect(screen.queryByText('Saved.')).not.toBeNull();
    advance(1);
    expect(screen.queryByText('Saved.')).toBeNull();
    advance(60_000);
    expect(screen.queryByText('Failed.')).not.toBeNull();
  });

  test('pauses while hovered, then resumes for the remaining time', async () => {
    render(Toaster);
    show(() => toast('Saved.'));
    advance(3000);
    await hover(shown());
    advance(10_000);
    expect(screen.queryByText('Saved.')).not.toBeNull();
    await leave(shown());
    advance(1999);
    expect(screen.queryByText('Saved.')).not.toBeNull();
    advance(1);
    expect(screen.queryByText('Saved.')).toBeNull();
  });

  test('closing the toast under the pointer, then moving away, starts the countdown again', async () => {
    render(Toaster);
    show(() => toast('First.'));
    await hover(shown());
    await fireEvent.click(screen.getByRole('button', {name: 'Dismiss'}));
    flushSync();
    // The removed toast gets no pointerout: the next move lands on the page.
    await fireEvent.pointerOver(document.body);
    show(() => toast('Second.'));
    advance(5000);
    expect(screen.queryByText('Second.')).toBeNull();
  });

  test('moving from one toast to another stays paused', async () => {
    render(Toaster);
    show(() => toast('First.'));
    show(() => toast('Second.'));
    const [one, two] = section().querySelectorAll('.pastel-toast');
    await hover(one);
    await fireEvent.pointerOut(one, {relatedTarget: two});
    await hover(two);
    advance(10_000);
    expect(screen.queryByText('First.')).not.toBeNull();
  });

  test('pauses while focus is inside', async () => {
    render(Toaster);
    show(() => toast('Saved.'));
    screen.getByRole('button', {name: 'Dismiss'}).focus();
    flushSync();
    advance(10_000);
    expect(screen.queryByText('Saved.')).not.toBeNull();
  });

  test('closing a toast while paused leaves no timer behind', async () => {
    render(Toaster);
    const first = show(() => toast('First.'));
    show(() => toast('Second.'));
    await hover(shown());
    dismissToast(first);
    flushSync();
    // Only the toast still shown gets its timer back, for the 5 seconds it had left.
    const timeout = vi.spyOn(globalThis, 'setTimeout');
    await leave(shown());
    expect(timeout.mock.calls.filter(([, delay]) => delay === 5000)).toHaveLength(1);
    advance(5000);
    expect(screen.queryByText('Second.')).toBeNull();
    expect(screen.queryByText('First.')).toBeNull();
  });

  test('a close button named Dismiss, or the given label, closes it', async () => {
    render(Toaster, {dismissLabel: 'Fermer'});
    show(() => toast('Saved.'));
    await fireEvent.click(screen.getByRole('button', {name: 'Fermer'}));
    flushSync();
    expect(screen.queryByText('Saved.')).toBeNull();
  });

  test('Escape closes the focused toast', async () => {
    render(Toaster);
    show(() => toast('First.'));
    show(() => toast('Second.'));
    const [, second] = screen.getAllByRole('button', {name: 'Dismiss'});
    second.focus();
    await fireEvent.keyDown(second, {key: 'Escape'});
    flushSync();
    expect(screen.queryByText('Second.')).toBeNull();
    expect(screen.queryByText('First.')).not.toBeNull();
  });

  test('closing the focused toast moves focus to the next one, else the previous', async () => {
    render(Toaster);
    show(() => toast('First.'));
    show(() => toast('Second.'));
    show(() => toast('Third.'));
    const buttons = () => screen.getAllByRole('button', {name: 'Dismiss'});
    buttons()[1].focus();
    await fireEvent.click(buttons()[1]);
    flushSync();
    expect(document.activeElement).toBe(buttons()[1]);
    expect(buttons()[1].closest('.pastel-toast')?.textContent).toContain('Third.');
    await fireEvent.click(buttons()[1]);
    flushSync();
    expect(document.activeElement).toBe(buttons()[0]);
  });

  test('closing the last focused toast gives focus back to where it was', async () => {
    const {container} = render(Toaster);
    const before = document.createElement('button');
    container.append(before);
    before.focus();
    show(() => toast('Saved.'));
    const close = screen.getByRole('button', {name: 'Dismiss'});
    close.focus();
    await fireEvent.click(close);
    flushSync();
    expect(document.activeElement).toBe(before);
  });

  test('the newest toast comes last', () => {
    render(Toaster);
    show(() => toast('First.'));
    show(() => toast('Second.'));
    const items = [...screen.getByRole('status').children].map((li) => li.textContent);
    expect(items[0]).toContain('First.');
    expect(items[1]).toContain('Second.');
  });

  test('while a dialog is open, the page holds its toasts back and their time stops', () => {
    render(Toaster);
    show(() => toast('Saved.'));
    advance(2000);
    const modal = enterModal();
    flushSync();
    expect(screen.queryByText('Saved.')).toBeNull();
    expect(screen.getByRole('status')).toBeTruthy();
    expect(screen.getByRole('alert')).toBeTruthy();
    advance(10_000);
    leaveModal(modal);
    flushSync();
    expect(screen.queryByText('Saved.')).not.toBeNull();
    advance(2999);
    expect(screen.queryByText('Saved.')).not.toBeNull();
    advance(1);
    expect(screen.queryByText('Saved.')).toBeNull();
  });

  test('the toaster of the dialog on top shows them, with the names of the page', () => {
    render(Toaster, {dismissLabel: 'Fermer', label: 'Avis'});
    const modal = enterModal();
    const other = enterModal();
    const inDialog = render(Toaster, {host: modal});
    const onTop = render(Toaster, {host: other});
    show(() => toast('Saved.'));
    expect(inDialog.container.textContent).not.toContain('Saved.');
    const shown = onTop.container.querySelector('.pastel-toaster') as HTMLElement;
    expect(shown.textContent).toContain('Saved.');
    expect(shown.getAttribute('aria-label')).toBe('Avis');
    expect(shown.querySelector('button')?.getAttribute('aria-label')).toBe('Fermer');
    leaveModal(other);
    leaveModal(modal);
  });

  test('a toast sent from an effect is shown once', () => {
    render(Toaster);
    render(ToastInEffect);
    flushSync();
    expect(screen.getAllByText('Welcome back.')).toHaveLength(1);
  });
});
