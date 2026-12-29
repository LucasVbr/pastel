import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {describe, expect, test} from 'vitest';
import BoundSelect from './BoundSelect.svelte';

describe('Select', () => {
  test('labels a select in a field', () => {
    const {container} = render(BoundSelect);
    const select = screen.getByRole('combobox', {name: 'Fruit'});
    expect(select.className).toBe('pastel-select');
    expect(container.firstElementChild?.className).toBe('pastel-field');
  });

  test('renders its options from children', () => {
    render(BoundSelect);
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual([
      'Apple',
      'Pear',
      'Plum',
    ]);
  });

  test('binds the value', async () => {
    render(BoundSelect);
    const select = screen.getByRole('combobox', {name: 'Fruit'}) as HTMLSelectElement;
    expect(select.value).toBe('pear');
    await userEvent.selectOptions(select, 'plum');
    expect(screen.getByRole('status').textContent).toBe('plum');
  });

  test('maps size to a class', () => {
    render(BoundSelect, {size: 'lg'});
    expect(screen.getByRole('combobox').classList).toContain('pastel-select--lg');
  });

  test('an error marks the select invalid', () => {
    render(BoundSelect, {error: 'Pick a fruit.'});
    const select = screen.getByRole('combobox');
    expect(select.getAttribute('aria-invalid')).toBe('true');
    expect(select.getAttribute('aria-describedby')).toBe(`${select.id}-error`);
  });

  test('forwards attributes to the select', () => {
    render(BoundSelect, {required: true, name: 'fruit'});
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.required).toBe(true);
    expect(select.name).toBe('fruit');
  });
});
