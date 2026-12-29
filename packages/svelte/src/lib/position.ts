// Places a menu or a tooltip next to the element it belongs to, in position:
// fixed, flipped to the other side and kept inside the window when it lacks room.

export type Side = 'top' | 'bottom';
export type Align = 'start' | 'center';

/** Between the element and what it is placed next to. */
const gap = 4;
/** Kept free along the edges of the window. */
const margin = 8;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

function rightToLeft(el: Element): boolean {
  return (
    getComputedStyle(el).direction === 'rtl' || el.closest('[dir]')?.getAttribute('dir') === 'rtl'
  );
}

export function place(floating: HTMLElement, anchor: HTMLElement, side: Side, align: Align): void {
  const target = anchor.getBoundingClientRect();
  const box = floating.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const height = document.documentElement.clientHeight;

  const above = target.top - gap - box.height;
  const below = target.bottom + gap;
  const fitsAbove = above >= margin;
  const fitsBelow = below + box.height <= height - margin;
  const top =
    side === 'bottom'
      ? fitsBelow || !fitsAbove
        ? below
        : above
      : fitsAbove || !fitsBelow
        ? above
        : below;

  const left =
    align === 'center'
      ? target.left + target.width / 2 - box.width / 2
      : rightToLeft(anchor)
        ? target.right - box.width
        : target.left;

  // Undo what the browser gives a popover: centered, filling the window.
  floating.style.position = 'fixed';
  floating.style.right = 'auto';
  floating.style.bottom = 'auto';
  floating.style.margin = '0';
  floating.style.top = `${clamp(top, margin, height - margin - box.height)}px`;
  floating.style.left = `${clamp(left, margin, width - margin - box.width)}px`;
}

/** Places it now and again on scroll and resize, until the returned function is called. */
export function follow(
  floating: HTMLElement,
  anchor: HTMLElement,
  side: Side,
  align: Align,
): () => void {
  const update = () => place(floating, anchor, side, align);
  update();
  window.addEventListener('resize', update);
  window.addEventListener('scroll', update, true);
  return () => {
    window.removeEventListener('resize', update);
    window.removeEventListener('scroll', update, true);
  };
}
