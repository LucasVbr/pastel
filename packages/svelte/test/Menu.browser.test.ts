import {render, screen} from '@testing-library/svelte';
import {userEvent} from 'vitest/browser';
import {describe, expect, test, vi} from 'vitest';
import FileMenu from './FileMenu.svelte';

const menu = () => document.querySelector('[role="menu"]') as HTMLElement;
const button = () => screen.getByRole('button', {name: 'Actions'});
const focused = () => document.activeElement?.textContent?.trim();
const isOpen = () => vi.waitFor(() => expect(menu().matches(':popover-open')).toBe(true));
const isClosed = () => vi.waitFor(() => expect(menu().matches(':popover-open')).toBe(false));

describe('Menu in a browser', () => {
  test('a click opens it and focuses the first item', async () => {
    render(FileMenu);
    await userEvent.click(button());
    await isOpen();
    await vi.waitFor(() => expect(focused()).toBe('Rename'));
    expect(button().getAttribute('aria-expanded')).toBe('true');
  });

  test('arrows move through the items, skipping disabled ones and wrapping', async () => {
    render(FileMenu);
    await userEvent.click(button());
    await vi.waitFor(() => expect(focused()).toBe('Rename'));
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('Duplicate');
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('Delete');
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('Rename');
    await userEvent.keyboard('{ArrowUp}');
    expect(focused()).toBe('Delete');
    await userEvent.keyboard('{Home}');
    expect(focused()).toBe('Rename');
    await userEvent.keyboard('{End}');
    expect(focused()).toBe('Delete');
  });

  test('ArrowDown on the button opens it at the first item, ArrowUp at the last', async () => {
    render(FileMenu);
    button().focus();
    await userEvent.keyboard('{ArrowDown}');
    await vi.waitFor(() => expect(focused()).toBe('Rename'));
    await userEvent.keyboard('{Escape}');
    await isClosed();
    await userEvent.keyboard('{ArrowUp}');
    await vi.waitFor(() => expect(focused()).toBe('Delete'));
  });

  test('Escape closes it and gives focus back to the button', async () => {
    render(FileMenu);
    await userEvent.click(button());
    await vi.waitFor(() => expect(focused()).toBe('Rename'));
    await userEvent.keyboard('{Escape}');
    await isClosed();
    expect(document.activeElement).toBe(button());
    expect(button().getAttribute('aria-expanded')).toBe('false');
  });

  test('Tab closes it', async () => {
    render(FileMenu);
    await userEvent.click(button());
    await vi.waitFor(() => expect(focused()).toBe('Rename'));
    await userEvent.keyboard('{Tab}');
    await isClosed();
  });

  test('choosing an item runs it once, closes the menu and gives focus back', async () => {
    const onrename = vi.fn();
    render(FileMenu, {onrename});
    await userEvent.click(button());
    await userEvent.click(screen.getByRole('menuitem', {name: 'Rename'}));
    await isClosed();
    expect(onrename).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(button());
  });

  test('Enter on an item chooses it', async () => {
    const ondelete = vi.fn();
    render(FileMenu, {ondelete});
    await userEvent.click(button());
    await vi.waitFor(() => expect(focused()).toBe('Rename'));
    await userEvent.keyboard('{End}{Enter}');
    await isClosed();
    expect(ondelete).toHaveBeenCalledOnce();
  });

  test('a disabled item does nothing', async () => {
    const onmove = vi.fn();
    render(FileMenu, {onmove});
    await userEvent.click(button());
    await isOpen();
    await userEvent.click(screen.getByRole('menuitem', {name: 'Move'}), {force: true});
    expect(menu().matches(':popover-open')).toBe(true);
    expect(onmove).not.toHaveBeenCalled();
  });

  test('it opens under its button', async () => {
    render(FileMenu, {style: 'padding: 40px'});
    await userEvent.click(button());
    await isOpen();
    const trigger = button().getBoundingClientRect();
    const box = menu().getBoundingClientRect();
    expect(box.top).toBeGreaterThanOrEqual(trigger.bottom);
    expect(Math.round(box.left)).toBe(Math.round(trigger.left));
  });

  test('near the bottom right of the window, it stays fully visible', async () => {
    render(FileMenu, {style: 'position: fixed; right: 0; bottom: 0'});
    await userEvent.click(button());
    await isOpen();
    const box = menu().getBoundingClientRect();
    expect(box.bottom).toBeLessThanOrEqual(window.innerHeight);
    expect(box.right).toBeLessThanOrEqual(window.innerWidth);
    expect(box.top).toBeGreaterThanOrEqual(0);
    expect(box.bottom).toBeLessThanOrEqual(button().getBoundingClientRect().top);
  });
});
