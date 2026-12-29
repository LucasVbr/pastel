import {describe, expect, test} from 'vitest';
import {pages} from '../src/lib/pagination.ts';

describe('pages', () => {
  test.each([
    [1, 1, [1]],
    [2, 2, [1, 2]],
    [1, 7, [1, 2, 3, 4, 5, 6, 7]],
    [1, 8, [1, 2, 3, 4, 5, 'gap', 8]],
    [4, 8, [1, 2, 3, 4, 5, 'gap', 8]],
    [5, 8, [1, 'gap', 4, 5, 6, 7, 8]],
    [5, 10, [1, 'gap', 4, 5, 6, 'gap', 10]],
    [10, 10, [1, 'gap', 6, 7, 8, 9, 10]],
    [50, 100, [1, 'gap', 49, 50, 51, 'gap', 100]],
  ])('page %i of %i', (page, count, expected) => {
    expect(pages(page, count)).toEqual(expected);
  });

  test('a page out of range is brought back in', () => {
    expect(pages(99, 10)).toEqual(pages(10, 10));
    expect(pages(0, 10)).toEqual(pages(1, 10));
    expect(pages(-3, 10)).toEqual(pages(1, 10));
  });

  test('no pages, nothing to show', () => {
    expect(pages(1, 0)).toEqual([]);
  });

  test('always the same length, the current page and its neighbours, in order', () => {
    for (let count = 1; count <= 50; count++) {
      for (let page = 1; page <= count; page++) {
        const list = pages(page, count);
        expect(list).toHaveLength(Math.min(count, 7));
        for (const near of [page - 1, page, page + 1]) {
          if (near >= 1 && near <= count) expect(list).toContain(near);
        }
        const numbers = list.filter((item) => item !== 'gap');
        expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
        expect(list.join(',')).not.toMatch(/gap,gap/);
        expect(list[0]).toBe(1);
        expect(list.at(-1)).toBe(count);
      }
    }
  });

  test('a page or a count that is not a whole number is made one', () => {
    expect(pages(Number.NaN, 10)).toEqual(pages(1, 10));
    expect(pages(5, Number.NaN)).toEqual([]);
    expect(pages(2, 7.5)).toEqual(pages(2, 7));
    expect(pages(Number.POSITIVE_INFINITY, 10)).toEqual(pages(1, 10));
  });
});
