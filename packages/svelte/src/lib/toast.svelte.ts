// The toasts waiting to be shown, shared by toast() and <Toaster />.
import {untrack} from 'svelte';

export type Tone = 'info' | 'success' | 'warning' | 'danger';
export type ToastOptions = {title?: string; duration?: number};
export type Toast = {id: string; tone: Tone; message: string; title?: string; duration: number};

/** Past this many, the oldest toast goes. */
const limit = 5;

let list = $state<Toast[]>([]);
let count = 0;

export const toasts = {
  get list(): Toast[] {
    return list;
  },
};

function add(tone: Tone, message: string, {title, duration}: ToastOptions = {}): string {
  // On the server the list would be shared by every request: show nothing.
  if (typeof window === 'undefined') return '';
  const id = `pastel-toast-${++count}`;
  const item: Toast = {
    id,
    tone,
    message,
    duration: duration ?? (tone === 'danger' ? Infinity : 5000),
  };
  if (title !== undefined) item.title = title;
  // toast() may run in an effect: reading the list must not make it depend on it.
  list = [...untrack(() => list), item].slice(-limit);
  return id;
}

/** Shows a toast: an info by default, a danger stays until closed. Returns its id. */
export const toast = Object.assign(
  (message: string, options?: ToastOptions) => add('info', message, options),
  {
    info: (message: string, options?: ToastOptions) => add('info', message, options),
    success: (message: string, options?: ToastOptions) => add('success', message, options),
    warning: (message: string, options?: ToastOptions) => add('warning', message, options),
    danger: (message: string, options?: ToastOptions) => add('danger', message, options),
  },
);

/** Closes one toast, or every toast without an id. */
export function dismissToast(id?: string): void {
  list = id === undefined ? [] : untrack(() => list).filter((item) => item.id !== id);
}

// While a Pastel Dialog is open, the rest of the page is inert: the dialog on
// top shows the toasts itself, and the page's Toaster holds them back.

let stack = $state<number[]>([]);
let modalCount = 0;

export const modals = {
  /** The newest open dialog, which shows the toasts. */
  get top(): number | undefined {
    return stack.at(-1);
  },
};

export function enterModal(): number {
  const id = ++modalCount;
  // Called from an effect: reading the stack must not make it depend on it.
  stack = [...untrack(() => stack), id];
  return id;
}

export function leaveModal(id: number): void {
  stack = untrack(() => stack).filter((open) => open !== id);
}

/** The page's Toaster: its names, reused by the toasters of dialogs. */
let page = $state<{label: string; dismissLabel: string} | undefined>();

export const pageToaster = {
  get current() {
    return page;
  },
  set current(value) {
    page = value;
  },
};
