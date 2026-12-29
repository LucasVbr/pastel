/** Seven slots: the first, the last, the current page and its neighbours, and two gaps. */
const slots = 7;

/**
 * The pages to show in a pagination of `count` pages, `'gap'` standing for "…".
 * Past seven pages it always shows seven items, so the bar keeps its width.
 */
export function pages(page: number, count: number): (number | 'gap')[] {
  if (count < 1) return [];
  const current = Math.min(Math.max(Math.round(page), 1), count);
  const range = (from: number, to: number) =>
    Array.from({length: to - from + 1}, (_, index) => from + index);
  if (count <= slots) return range(1, count);
  // Near an end, the pages on that side fill the slots of the gap.
  if (current <= 4) return [...range(1, 5), 'gap', count];
  if (current >= count - 3) return [1, 'gap', ...range(count - 4, count)];
  return [1, 'gap', current - 1, current, current + 1, 'gap', count];
}
