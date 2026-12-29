import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import PlanTable from './PlanTable.svelte';

describe('Table', () => {
  test('a table in a region named by its caption, which takes focus to scroll', () => {
    render(PlanTable);
    const region = screen.getByRole('region', {name: 'Plans'});
    expect(region.className).toBe('pastel-table-scroll');
    expect(region.getAttribute('tabindex')).toBe('0');
    const table = screen.getByRole('table', {name: 'Plans'});
    expect(table.className).toBe('pastel-table');
    expect(region.firstElementChild).toBe(table);
    expect(table.querySelector('caption')?.id).toBe(region.getAttribute('aria-labelledby'));
  });

  test('the rows given are in the table', () => {
    render(PlanTable);
    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Column 1',
      'Column 2',
    ]);
    expect(screen.getAllByRole('cell')).toHaveLength(2);
  });

  test('compact adds its class, extra attributes go on the table', () => {
    render(PlanTable, {compact: true});
    const table = screen.getByTestId('table');
    expect(table.tagName).toBe('TABLE');
    expect(table.classList).toContain('pastel-table--compact');
  });
});
