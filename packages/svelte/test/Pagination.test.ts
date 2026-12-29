import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import Pagination from '../src/lib/Pagination.svelte';

const href = (page: number) => `?page=${page}`;
const texts = () => [...document.querySelectorAll('li')].map((li) => li.textContent?.trim());

describe('Pagination', () => {
  test('a named nav with Previous, the pages and Next', () => {
    render(Pagination, {page: 5, count: 10, href});
    const nav = screen.getByRole('navigation', {name: 'Pagination'});
    expect(nav.className).toBe('pastel-pagination');
    expect(nav.querySelector('ul')?.className).toBe('pastel-pagination__list');
    expect(texts()).toEqual(['Previous', '1', '…', '4', '5', '6', '…', '10', 'Next']);
  });

  test('each page links to its address, the current one says so', () => {
    render(Pagination, {page: 5, count: 10, href});
    const current = screen.getByRole('link', {name: '5'});
    expect(current.getAttribute('aria-current')).toBe('page');
    expect(current.getAttribute('href')).toBe('?page=5');
    expect(current.className).toBe('pastel-pagination__link');
    expect(screen.getByRole('link', {name: '10'}).getAttribute('href')).toBe('?page=10');
    expect(screen.getByRole('link', {name: '4'}).hasAttribute('aria-current')).toBe(false);
  });

  test('Previous and Next go to the pages around', () => {
    render(Pagination, {page: 5, count: 10, href});
    expect(screen.getByRole('link', {name: 'Previous'}).getAttribute('href')).toBe('?page=4');
    expect(screen.getByRole('link', {name: 'Next'}).getAttribute('href')).toBe('?page=6');
  });

  test('the gaps are not read', () => {
    render(Pagination, {page: 5, count: 10, href});
    const gaps = document.querySelectorAll('.pastel-pagination__gap');
    expect(gaps).toHaveLength(2);
    for (const gap of gaps) expect(gap.getAttribute('aria-hidden')).toBe('true');
  });

  test('at the ends, Previous or Next goes nowhere', () => {
    render(Pagination, {page: 1, count: 3, href});
    const previous = screen.getByText('Previous');
    expect(previous.hasAttribute('href')).toBe(false);
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    expect(previous.getAttribute('role')).toBe('link');
    expect(screen.getByRole('link', {name: 'Next'}).getAttribute('href')).toBe('?page=2');
  });

  test('on the last page, Next goes nowhere', () => {
    render(Pagination, {page: 3, count: 3, href});
    expect(screen.getByText('Next').getAttribute('aria-disabled')).toBe('true');
  });

  test('the words can be translated', () => {
    render(Pagination, {
      page: 2,
      count: 3,
      href,
      label: 'Pages',
      previousLabel: 'Précédente',
      nextLabel: 'Suivante',
    });
    expect(screen.getByRole('navigation', {name: 'Pages'})).toBeTruthy();
    expect(screen.getByRole('link', {name: 'Précédente'})).toBeTruthy();
    expect(screen.getByRole('link', {name: 'Suivante'})).toBeTruthy();
  });

  test('with a single page, nothing', () => {
    const {container} = render(Pagination, {page: 1, count: 1, href});
    expect(container.innerHTML.replace(/<!--.*?-->/g, '')).toBe('');
  });

  test('a page that is not a number shows the first page', () => {
    render(Pagination, {page: Number.NaN, count: 10, href});
    expect(document.body.innerHTML).not.toContain('NaN');
    expect(screen.getByRole('link', {name: '1'}).getAttribute('aria-current')).toBe('page');
    expect(screen.getByRole('link', {name: 'Next'}).getAttribute('href')).toBe('?page=2');
  });
});
