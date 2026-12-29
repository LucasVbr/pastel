import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import FileMenu from './FileMenu.svelte';

const menu = () => document.querySelector('[role="menu"]') as HTMLElement;

describe('Menu', () => {
  test('its button says it opens a menu, closed for now', () => {
    render(FileMenu);
    const button = screen.getByRole('button', {name: 'Actions'});
    expect(button.getAttribute('aria-haspopup')).toBe('menu');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-controls')).toBe(menu().id);
    expect(button.classList).toContain('pastel-button');
  });

  test('the menu is a popover named by its button', () => {
    render(FileMenu);
    const button = screen.getByRole('button', {name: 'Actions', hidden: true});
    expect(menu().className).toBe('pastel-menu');
    expect(menu().getAttribute('popover')).toBe('auto');
    expect(menu().getAttribute('aria-labelledby')).toBe(button.id);
  });

  test('items are menu items that Tab skips, the separator is a separator', () => {
    render(FileMenu);
    const items = [...menu().querySelectorAll('[role="menuitem"]')] as HTMLButtonElement[];
    expect(items.map((item) => item.textContent?.trim())).toEqual([
      'Rename',
      'Move',
      'Duplicate',
      'Delete',
    ]);
    expect(items.every((item) => item.tabIndex === -1 && item.type === 'button')).toBe(true);
    expect(items[0].className).toBe('pastel-menu__item');
    expect(items[1].disabled).toBe(true);
    expect(items[3].classList).toContain('pastel-menu__item--danger');
    expect(menu().querySelector('hr.pastel-separator.pastel-menu__separator')).not.toBeNull();
  });

  test('an icon trigger is named by the label', () => {
    render(FileMenu, {icon: true});
    const button = screen.getByRole('button', {name: 'More actions'});
    expect(button.classList).toContain('pastel-button--icon');
    expect(button.querySelector('svg')).not.toBeNull();
  });
});
