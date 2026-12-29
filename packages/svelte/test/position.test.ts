import {afterEach, beforeEach, describe, expect, test} from 'vitest';
import {place} from '../src/lib/position.ts';

const rect = (x: number, y: number, width: number, height: number) =>
  ({x, y, left: x, top: y, width, height, right: x + width, bottom: y + height}) as DOMRect;

function element(box: DOMRect) {
  const el = document.createElement('div');
  el.getBoundingClientRect = () => box;
  return el;
}

const at = (el: HTMLElement) => [parseFloat(el.style.left), parseFloat(el.style.top)];

beforeEach(() => {
  Object.defineProperty(document.documentElement, 'clientWidth', {value: 800, configurable: true});
  Object.defineProperty(document.documentElement, 'clientHeight', {value: 600, configurable: true});
});
afterEach(() => {
  document.documentElement.dir = '';
});

describe('place()', () => {
  test('does not depend on the popover defaults of the browser', () => {
    const floating = element(rect(0, 0, 160, 120));
    place(floating, element(rect(100, 50, 80, 40)), 'bottom', 'start');
    expect(floating.style.position).toBe('fixed');
    expect(floating.style.right).toBe('auto');
    expect(floating.style.bottom).toBe('auto');
    expect(floating.style.margin).toBe('0px');
  });

  test('puts it under the anchor, lined up with its start, with a small gap', () => {
    const floating = element(rect(0, 0, 160, 120));
    place(floating, element(rect(100, 50, 80, 40)), 'bottom', 'start');
    expect(at(floating)).toEqual([100, 94]);
  });

  test('puts it above when there is no room below', () => {
    const floating = element(rect(0, 0, 160, 120));
    place(floating, element(rect(100, 500, 80, 40)), 'bottom', 'start');
    expect(at(floating)).toEqual([100, 376]);
  });

  test('puts it below when asked above but there is no room', () => {
    const floating = element(rect(0, 0, 100, 30));
    place(floating, element(rect(100, 10, 80, 40)), 'top', 'center');
    expect(at(floating)).toEqual([90, 54]);
  });

  test('centers it on the anchor', () => {
    const floating = element(rect(0, 0, 100, 30));
    place(floating, element(rect(300, 300, 80, 40)), 'top', 'center');
    expect(at(floating)).toEqual([290, 266]);
  });

  test('keeps it inside the window on the right and on the left', () => {
    const wide = element(rect(0, 0, 200, 100));
    place(wide, element(rect(700, 50, 80, 40)), 'bottom', 'start');
    expect(at(wide)[0]).toBe(592);
    const centered = element(rect(0, 0, 200, 30));
    place(centered, element(rect(0, 300, 40, 40)), 'top', 'center');
    expect(at(centered)[0]).toBe(8);
  });

  test('lines it up with the end of the anchor in a right-to-left page', () => {
    document.documentElement.dir = 'rtl';
    const floating = element(rect(0, 0, 160, 120));
    const anchor = element(rect(300, 50, 80, 40));
    document.body.append(anchor);
    place(floating, anchor, 'bottom', 'start');
    anchor.remove();
    expect(at(floating)[0]).toBe(220);
  });
});
