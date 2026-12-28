/** Colors are named after their role. Each one has a light and a dark value. */
export const colors = {
  background: {light: '#F4F6F8', dark: '#10171D'},
  surface: {light: '#FFFFFF', dark: '#18222B'},
  ink: {light: '#16212B', dark: '#E6EBEF'},
  'ink-muted': {light: '#536270', dark: '#93A3B1'},
  /** Separators and card outlines. */
  border: {light: '#D0D8DF', dark: '#2A3640'},
  /** Outline of controls: it must stay visible on its own. */
  'border-strong': {light: '#7C8B98', dark: '#64778A'},
  accent: {light: '#3F6382', dark: '#9DBBD3'},
  'accent-hover': {light: '#325270', dark: '#B5CDE0'},
  /** Tinted background: selection, badges, focus ring. */
  'accent-soft': {light: '#E1E9F0', dark: '#22323F'},
  /** Text placed on `accent` or `accent-hover`. */
  'on-accent': {light: '#FFFFFF', dark: '#10171D'},
  danger: {light: '#B3372B', dark: '#F0958A'},
  success: {light: '#2F6F4E', dark: '#86C5A2'},
  warning: {light: '#8A5A00', dark: '#E3B566'},
} as const;

/** The bigger the element, the smaller its corners look. */
export const radii = {
  field: '0.75rem',
  card: '1rem',
  pill: '999px',
} as const;

export const spaces = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  6: '1.5rem',
  8: '2rem',
  12: '3rem',
} as const;

export const fonts = {
  sans: "'Instrument Sans', system-ui, sans-serif",
} as const;

export const textSizes = {
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.375rem',
  '2xl': '1.75rem',
} as const;

export const borderWidths = {
  default: '1px',
  /** Focus ring: thicker so it stays visible. */
  focus: '2px',
} as const;

/** Gap between a control and its focus ring. */
export const focusOffset = '2px';

/** Shared by buttons and fields, so they line up side by side. */
export const controlHeights = {
  sm: '2rem',
  md: '2.5rem',
  lg: '3rem',
} as const;
