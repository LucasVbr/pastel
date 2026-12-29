import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import PeopleList from './PeopleList.svelte';

const item = (title: string) => screen.getByText(title).closest('li') as HTMLElement;

describe('List', () => {
  test('a list of items, with extra attributes on the list', () => {
    render(PeopleList);
    const list = screen.getByRole('list', {name: 'People'});
    expect(list.tagName).toBe('UL');
    expect(list.className).toBe('pastel-list');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('an item puts its start, its title, its description and its end in a row', () => {
    render(PeopleList);
    const row = item('Ada Lovelace').firstElementChild as HTMLElement;
    expect(item('Ada Lovelace').className).toBe('pastel-list__item');
    expect(row.className).toBe('pastel-list__row');
    expect([...row.children].map((part) => part.className)).toEqual([
      'pastel-list__start',
      'pastel-list__content',
      'pastel-list__end',
    ]);
    expect(screen.getByText('Ada Lovelace').className).toBe('pastel-list__title');
    expect(screen.getByText('Owner').className).toBe('pastel-list__description');
    expect(row.querySelector('.pastel-list__end button')?.textContent).toBe('Remove');
  });

  test('without a start or an end, only the text', () => {
    render(PeopleList);
    const row = item('Alan Turing').firstElementChild as HTMLElement;
    expect([...row.children].map((part) => part.className)).toEqual(['pastel-list__content']);
  });

  test('an item with href is a link across the whole row', () => {
    render(PeopleList);
    const link = screen.getByRole('link', {name: /Grace Hopper/});
    expect(link.getAttribute('href')).toBe('/people/grace');
    expect(link.className).toBe('pastel-list__row pastel-list__link');
    expect(link.parentElement).toBe(item('Grace Hopper'));
    expect(link.textContent).toContain('Can edit');
  });

  test('children take the place of the description', () => {
    render(PeopleList);
    const description = item('Alan Turing').querySelector('.pastel-list__description');
    expect(description?.innerHTML).toContain('<strong>today</strong>');
  });
});
