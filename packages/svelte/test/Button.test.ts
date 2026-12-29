import {render, screen} from '@testing-library/svelte';
import {createRawSnippet} from 'svelte';
import {describe, expect, test, vi} from 'vitest';
import Button from '../src/lib/Button.svelte';

const text = (value: string) => createRawSnippet(() => ({render: () => `<span>${value}</span>`}));

describe('Button', () => {
  test('renders a button with type="button"', () => {
    render(Button, {children: text('Save')});
    const button = screen.getByRole('button', {name: 'Save'});
    expect(button.className).toBe('pastel-button');
    expect(button.getAttribute('type')).toBe('button');
  });

  test('maps variant and size to classes', () => {
    render(Button, {variant: 'primary', size: 'sm', children: text('Save')});
    expect(screen.getByRole('button').classList).toContain('pastel-button--primary');
    expect(screen.getByRole('button').classList).toContain('pastel-button--sm');
  });

  test('medium size adds no class', () => {
    render(Button, {size: 'md', children: text('Save')});
    expect(screen.getByRole('button').className).toBe('pastel-button');
  });

  test('renders a link when href is set', () => {
    render(Button, {href: '/docs', children: text('Docs')});
    const link = screen.getByRole('link', {name: 'Docs'});
    expect(link.getAttribute('href')).toBe('/docs');
    expect(link.classList).toContain('pastel-button');
    expect(link.hasAttribute('type')).toBe(false);
  });

  test('a disabled link is not clickable', () => {
    const {container} = render(Button, {href: '/x', disabled: true, children: text('Docs')});
    const link = container.querySelector('a');
    expect(link).not.toBeNull();
    expect(link?.hasAttribute('href')).toBe(false);
    expect(link?.getAttribute('aria-disabled')).toBe('true');
  });

  test('a disabled link ignores clicks', () => {
    const onclick = vi.fn();
    render(Button, {href: '/x', disabled: true, onclick, children: text('Docs')});
    const link = screen.getByRole('link', {name: 'Docs'});
    link.click();
    expect(onclick).not.toHaveBeenCalled();
    expect(link.getAttribute('aria-disabled')).toBe('true');
  });

  test('type can be overridden', () => {
    render(Button, {type: 'submit', children: text('Send')});
    expect(screen.getByRole('button').getAttribute('type')).toBe('submit');
  });

  test('keeps Pastel classes when given a class', () => {
    render(Button, {class: 'mine', children: text('Save')});
    const {classList} = screen.getByRole('button');
    expect(classList).toContain('pastel-button');
    expect(classList).toContain('mine');
  });

  test('forwards attributes', () => {
    render(Button, {'aria-label': 'Close', children: text('×')});
    expect(screen.getByRole('button', {name: 'Close'})).toBeTruthy();
  });

  test('icon adds the icon class and keeps its name', () => {
    render(Button, {icon: true, 'aria-label': 'Close', children: text('×')});
    const button = screen.getByRole('button', {name: 'Close'});
    expect(button.classList).toContain('pastel-button--icon');
  });

  test('icon works on a link, with a size and a variant', () => {
    render(Button, {
      icon: true,
      'aria-label': 'Settings',
      href: '/settings',
      size: 'lg',
      variant: 'outline',
      children: text('⚙'),
    });
    const {classList} = screen.getByRole('link', {name: 'Settings'});
    expect([...classList]).toEqual([
      'pastel-button',
      'pastel-button--outline',
      'pastel-button--lg',
      'pastel-button--icon',
    ]);
  });

  test('without icon, no icon class', () => {
    render(Button, {children: text('Save')});
    expect(screen.getByRole('button').classList).not.toContain('pastel-button--icon');
  });
});
