import {render, screen} from '@testing-library/svelte';
import {userEvent} from 'vitest/browser';
import {describe, expect, test, vi} from 'vitest';
import Dialog from '../src/lib/Dialog.svelte';
import OpenDialog from './OpenDialog.svelte';

const dialog = () => document.querySelector('dialog') as HTMLDialogElement;
const state = () => screen.getByRole('status').textContent;
const closed = () => vi.waitFor(() => expect(dialog().open).toBe(false));

async function opened(props = {}) {
  const onclose = vi.fn();
  render(OpenDialog, {onclose, ...props});
  const opener = screen.getByRole('button', {name: 'Open'});
  await userEvent.click(opener);
  await vi.waitFor(() => expect(dialog().matches(':modal')).toBe(true));
  return {onclose, opener};
}

describe('Dialog in a browser', () => {
  test('opens as a modal when open is set', async () => {
    await opened();
    expect(document.activeElement && dialog().contains(document.activeElement)).toBe(true);
  });

  test('Escape closes it, unbinds open, calls onclose once and gives focus back', async () => {
    const {onclose, opener} = await opened();
    await userEvent.keyboard('{Escape}');
    await closed();
    await vi.waitFor(() => expect(state()).toBe('open=false'));
    expect(onclose).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(opener);
  });

  test('the close button closes it the same way', async () => {
    const {onclose, opener} = await opened();
    await userEvent.click(screen.getByRole('button', {name: 'Close'}));
    await closed();
    await vi.waitFor(() => expect(state()).toBe('open=false'));
    expect(onclose).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(opener);
  });

  test('a form with method="dialog" closes it and calls onclose', async () => {
    const {onclose, opener} = await opened();
    await userEvent.click(screen.getByRole('button', {name: 'Cancel'}));
    await closed();
    await vi.waitFor(() => expect(onclose).toHaveBeenCalledOnce());
    expect(state()).toBe('open=false');
    expect(document.activeElement).toBe(opener);
  });

  test('a click on the backdrop does not close it by default', async () => {
    const {onclose} = await opened();
    await userEvent.click(document.body, {position: {x: 2, y: 2}});
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(dialog().open).toBe(true);
    expect(onclose).not.toHaveBeenCalled();
  });

  test('a click on the backdrop closes a dismissible dialog, a click inside does not', async () => {
    const {onclose, opener} = await opened({dismissible: true});
    await userEvent.click(screen.getByText('This cannot be undone.'));
    expect(dialog().open).toBe(true);
    await userEvent.click(document.body, {position: {x: 2, y: 2}});
    await closed();
    await vi.waitFor(() => expect(onclose).toHaveBeenCalledOnce());
    expect(document.activeElement).toBe(opener);
  });

  test('the app closing it does not call onclose', async () => {
    const {onclose} = await opened();
    await userEvent.click(screen.getByRole('button', {name: 'Close from the app'}));
    await closed();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(onclose).not.toHaveBeenCalled();
  });

  test('a drag that starts inside a dismissible dialog and ends on the backdrop leaves it open', async () => {
    await opened({dismissible: true});
    const text = screen.getByText('This cannot be undone.');
    const box = text.getBoundingClientRect();
    // Chrome sends the click to the common ancestor of where the press and the release were.
    text.dispatchEvent(
      new PointerEvent('pointerdown', {bubbles: true, clientX: box.left + 2, clientY: box.top + 2}),
    );
    dialog().dispatchEvent(new MouseEvent('click', {bubbles: true, clientX: 2, clientY: 2}));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(dialog().open).toBe(true);
  });

  test('an onclick of its own is still called', async () => {
    const onclick = vi.fn();
    render(Dialog, {title: 'Hello', open: true, onclick});
    await vi.waitFor(() => expect(dialog().open).toBe(true));
    await userEvent.click(screen.getByText('Hello'));
    expect(onclick).toHaveBeenCalledOnce();
  });
});
