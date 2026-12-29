import '@lucasvbr/pastel-tokens';
import '@lucasvbr/pastel-css';
import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import PlanTable from './PlanTable.svelte';

describe('Table in a browser', () => {
  test('a table wider than its box scrolls in its region and leaves the page as wide', () => {
    render(PlanTable, {columns: 12, width: '320px'});
    const region = screen.getByRole('region', {name: 'Plans'});
    expect(region.scrollWidth).toBeGreaterThan(region.clientWidth);
    expect(region.clientWidth).toBeLessThanOrEqual(320);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  });
});
