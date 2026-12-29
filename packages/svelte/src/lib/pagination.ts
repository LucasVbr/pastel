/** Seven slots: the first, the last, the current page and its neighbours, and two gaps. */
const slots = 7;

/**
 * The pages to show in a pagination of `count` pages, `'gap'` standing for "…".
 * Past seven pages it always shows seven items, so the bar keeps its width.
 */
export function pages(page: number, count: number): (number | 'gap')[] {
  const total = Number.isFinite(count) ? Math.floor(count) : 0;
  if (total < 1) return [];
  const current = currentPage(page, total);
  const range = (from: number, to: number) =>
    Array.from({length: to - from + 1}, (_, index) => from + index);
  if (total <= slots) return range(1, total);
  // Near an end, the pages on that side fill the slots of the gap.
  if (current <= 4) return [...range(1, 5), 'gap', total];
  if (current >= total - 3) return [1, 'gap', ...range(total - 4, total)];
  return [1, 'gap', current - 1, current, current + 1, 'gap', total];
}

/** The page to show: a whole number from 1 to `count`; anything else is the first page. */
export function currentPage(page: number, count: number): number {
  if (!Number.isFinite(page)) return 1;
  return Math.min(Math.max(Math.round(page), 1), Math.max(Math.floor(count), 1));
}
