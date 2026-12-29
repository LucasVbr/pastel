// The toasts waiting to be shown, shared by toast() and <Toaster />.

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
  list = [...list, item].slice(-limit);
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
  list = id === undefined ? [] : list.filter((item) => item.id !== id);
}
