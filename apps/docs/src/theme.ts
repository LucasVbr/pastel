export type ThemeChoice = 'system' | 'light' | 'dark';

/** Forces a theme on `root`, or lets the system decide (no `data-theme`). */
export function applyTheme(root: HTMLElement, choice: ThemeChoice): void {
  if (choice === 'system') root.removeAttribute('data-theme');
  else root.dataset.theme = choice;
}
