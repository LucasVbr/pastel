import {render, screen} from '@testing-library/svelte';
import {createRawSnippet} from 'svelte';
import {describe, expect, test} from 'vitest';
import Link from '../src/lib/Link.svelte';

const text = (value: string) => createRawSnippet(() => ({render: () => `<span>${value}</span>`}));

describe('Link', () => {
  test('renders a link with the Pastel class', () => {
    render(Link, {href: '/docs', children: text('Docs')});
    const link = screen.getByRole('link', {name: 'Docs'});
    expect(link.getAttribute('href')).toBe('/docs');
    expect(link.className).toBe('pastel-link');
    expect(link.hasAttribute('target')).toBe(false);
  });

  test('muted adds its class', () => {
    render(Link, {href: '/', muted: true, children: text('Home')});
    expect(screen.getByRole('link').classList).toContain('pastel-link--muted');
  });

  test('external opens in a new tab and says so to assistive tech only', () => {
    render(Link, {href: 'https://svelte.dev', external: true, children: text('Svelte')});
    const link = screen.getByRole('link', {name: /^Svelte\s\(opens in a new tab\)$/});
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    expect(link.querySelector('.pastel-link__hint')?.textContent).toBe('(opens in a new tab)');
    expect(link.querySelector('svg.pastel-link__external')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
  });

  test('the hint can be translated', () => {
    render(Link, {
      href: 'https://svelte.dev',
      external: true,
      externalLabel: '(nouvel onglet)',
      children: text('Svelte'),
    });
    expect(screen.getByRole('link', {name: /^Svelte\s\(nouvel onglet\)$/})).toBeTruthy();
  });

  test('keeps Pastel classes and forwards attributes', () => {
    render(Link, {href: '/', class: 'mine', title: 'Back home', children: text('Home')});
    const link = screen.getByTitle('Back home');
    expect(link.classList).toContain('pastel-link');
    expect(link.classList).toContain('mine');
  });

  test('an external link keeps a rel of its own', () => {
    render(Link, {
      href: 'https://social.example/@me',
      external: true,
      rel: 'me',
      children: text('Me'),
    });
    const rel = screen.getByRole('link').getAttribute('rel')?.split(' ');
    expect(rel).toEqual(['me', 'noopener', 'noreferrer']);
  });
});
