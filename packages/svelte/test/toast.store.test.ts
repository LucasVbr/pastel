import {beforeEach, describe, expect, test, vi} from 'vitest';
import {
  dismissToast,
  enterModal,
  leaveModal,
  modals,
  toast,
  toasts,
} from '../src/lib/toast.svelte.ts';

beforeEach(() => dismissToast());

describe('toast()', () => {
  test('adds an info toast that lasts 5 seconds and returns its id', () => {
    const id = toast('Saved.');
    expect(toasts.list).toEqual([{id, tone: 'info', message: 'Saved.', duration: 5000}]);
  });

  test('each tone has its own function; a danger stays until closed', () => {
    toast.success('Sent.');
    toast.warning('Almost full.');
    toast.info('New version.');
    toast.danger('Failed.');
    expect(toasts.list.map((t) => [t.tone, t.duration])).toEqual([
      ['success', 5000],
      ['warning', 5000],
      ['info', 5000],
      ['danger', Infinity],
    ]);
  });

  test('takes a title and a duration', () => {
    toast.danger('Your card has expired.', {title: 'Payment declined', duration: 8000});
    expect(toasts.list[0]).toMatchObject({title: 'Payment declined', duration: 8000});
  });

  test('ids are unique', () => {
    expect(toast('a')).not.toBe(toast('b'));
  });

  test('keeps at most 5 toasts: the oldest goes', () => {
    for (const n of [1, 2, 3, 4, 5, 6]) toast(`${n}`);
    expect(toasts.list.map((t) => t.message)).toEqual(['2', '3', '4', '5', '6']);
  });

  test('does nothing on the server', () => {
    vi.stubGlobal('window', undefined);
    try {
      expect(toast('Saved.')).toBe('');
      expect(toasts.list).toEqual([]);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('dismissToast()', () => {
  test('removes one toast by id', () => {
    const first = toast('a');
    toast('b');
    dismissToast(first);
    expect(toasts.list.map((t) => t.message)).toEqual(['b']);
  });

  test('removes every toast without an id', () => {
    toast('a');
    toast('b');
    dismissToast();
    expect(toasts.list).toEqual([]);
  });
});

describe('modals', () => {
  test('the newest open modal is on top, and leaving it uncovers the one below', () => {
    expect(modals.top).toBeUndefined();
    const first = enterModal();
    const second = enterModal();
    expect(first).not.toBe(second);
    expect(modals.top).toBe(second);
    leaveModal(second);
    expect(modals.top).toBe(first);
    leaveModal(first);
    expect(modals.top).toBeUndefined();
  });

  test('leaving twice, or out of order, is harmless', () => {
    const first = enterModal();
    const second = enterModal();
    leaveModal(first);
    leaveModal(first);
    expect(modals.top).toBe(second);
    leaveModal(second);
    expect(modals.top).toBeUndefined();
  });
});
