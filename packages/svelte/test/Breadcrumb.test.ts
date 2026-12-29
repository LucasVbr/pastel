import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import Breadcrumb from '../src/lib/Breadcrumb.svelte';

const items = [
  {label: 'Home', href: '/'},
  {label: 'Projects', href: '/projects'},
  {label: 'Pastel', href: '/projects/pastel'},
];

describe('Breadcrumb', () => {
  test('a named nav with an ordered list', () => {
    render(Breadcrumb, {items});
    const nav = screen.getByRole('navigation', {name: 'Breadcrumb'});
    expect(nav.className).toBe('pastel-breadcrumb');
    const list = nav.querySelector('ol');
    expect(list?.className).toBe('pastel-breadcrumb__list');
    expect(list?.querySelectorAll('li.pastel-breadcrumb__item')).toHaveLength(3);
  });

  test('every item but the last is a muted link', () => {
    render(Breadcrumb, {items});
    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Home', 'Projects']);
    expect(links[1].getAttribute('href')).toBe('/projects');
    expect(links[1].className).toBe('pastel-link pastel-link--muted');
  });

  test('the last item is the current page, not a link', () => {
    render(Breadcrumb, {items});
    const current = screen.getByText('Pastel');
    expect(current.tagName).toBe('SPAN');
    expect(current.getAttribute('aria-current')).toBe('page');
  });

  test('the name can be translated', () => {
    render(Breadcrumb, {items, label: "Fil d'Ariane"});
    expect(screen.getByRole('navigation', {name: "Fil d'Ariane"})).toBeTruthy();
  });

  test('an item above without an address is text, not a link', () => {
    render(Breadcrumb, {items: [{label: 'Home', href: '/'}, {label: 'Archive'}, {label: 'Post'}]});
    // jsdom does not count <a href=""> as a link, browsers do: look at the tags.
    expect([...document.querySelectorAll('a')].map((link) => link.textContent)).toEqual(['Home']);
    expect(screen.getByText('Archive').hasAttribute('aria-current')).toBe(false);
  });
});
