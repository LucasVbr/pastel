// The HTML a person writes by hand to get what each Svelte component renders.
// test/html.test.ts checks every function against the real component.
import type {Size} from '@lucasvbr/pastel-svelte';

type ButtonArgs = {
  variant?: 'default' | 'primary' | 'outline';
  size?: Size;
  href?: string;
  disabled?: boolean;
  /** Icon only: `label` names it for assistive tech. */
  icon?: boolean;
  label?: string;
  text: string;
};
type BadgeArgs = {tone?: 'success' | 'warning' | 'danger' | 'info'; text: string};
type CardArgs = {text: string};
type AvatarArgs = {src?: string; alt: string; initials: string; size?: Size};
type Messages = {hint?: string; error?: string};
type FieldArgs = {
  label: string;
  size?: Size;
  disabled?: boolean;
  id: string;
  value?: string;
} & Messages;
type TextareaArgs = FieldArgs & {rows?: number};
type CheckArgs = {label: string; id: string; checked?: boolean; disabled?: boolean} & Messages;
type RadioGroupArgs = {
  legend: string;
  /** Used for the ids of the hint and the error. */
  id: string;
  name: string;
  options: {value: string; label: string}[];
  value?: string;
  disabled?: boolean;
} & Messages;
type AlertArgs = {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  live?: boolean;
  dismissible?: boolean;
  text: string;
};
/** Each option's value is its text. */
type SelectArgs = FieldArgs & {options: string[]};

const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

export function buttonHtml({
  variant = 'default',
  size = 'md',
  href,
  disabled,
  icon,
  label,
  text,
}: ButtonArgs): string {
  const css = classes(
    'pastel-button',
    variant !== 'default' && `pastel-button--${variant}`,
    size !== 'md' && `pastel-button--${size}`,
    icon && 'pastel-button--icon',
  );
  const name = label ? ` aria-label="${label}"` : '';
  if (href === undefined) {
    return `<button class="${css}" type="button"${name}${disabled ? ' disabled' : ''}>${text}</button>`;
  }
  // A link cannot be disabled: it loses its href and says so to assistive tech.
  if (disabled) return `<a class="${css}"${name} role="link" aria-disabled="true">${text}</a>`;
  return `<a class="${css}"${name} href="${href}">${text}</a>`;
}

export function badgeHtml({tone, text}: BadgeArgs): string {
  return `<span class="${classes('pastel-badge', tone && `pastel-badge--${tone}`)}">${text}</span>`;
}

export function avatarHtml({src, alt, initials, size = 'md'}: AvatarArgs): string {
  const css = classes('pastel-avatar', size !== 'md' && `pastel-avatar--${size}`);
  if (src) {
    return `<span class="${css}"><img class="pastel-avatar__image" src="${src}" alt="${alt}"></span>`;
  }
  // Without a picture, the initials stand for it: name them, or hide a decorative avatar.
  const a11y = alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"';
  return `<span class="${css}" ${a11y}>${initials}</span>`;
}

export function cardHtml({text}: CardArgs): string {
  return `<div class="pastel-card">${text}</div>`;
}

/** aria-invalid and aria-describedby for a control with a hint or an error. */
function messageAttributes(id: string, {hint, error}: Messages): string[] {
  if (error) return ['aria-invalid="true"', `aria-describedby="${id}-error"`];
  if (hint) return [`aria-describedby="${id}-hint"`];
  return [];
}

/** The pastel-field block around a label, its control and the hint or error. */
function frame(id: string, inner: string, {hint, error}: Messages): string {
  const message = error
    ? `\n  <p class="pastel-error" id="${id}-error">${error}</p>`
    : hint
      ? `\n  <p class="pastel-hint" id="${id}-hint">${hint}</p>`
      : '';
  return `<div class="pastel-field">\n  ${inner}${message}\n</div>`;
}

export function fieldHtml({
  label,
  size = 'md',
  disabled,
  id,
  value,
  ...messages
}: FieldArgs): string {
  const css = classes('pastel-input', size !== 'md' && `pastel-input--${size}`);
  const attributes = [`id="${id}"`, `class="${css}"`, ...messageAttributes(id, messages)];
  if (value) attributes.push(`value="${value}"`);
  if (disabled) attributes.push('disabled');
  return frame(
    id,
    `<label class="pastel-label" for="${id}">${label}</label>\n  <input ${attributes.join(' ')}>`,
    messages,
  );
}

export function textareaHtml({
  label,
  size = 'md',
  disabled,
  id,
  value = '',
  rows,
  ...messages
}: TextareaArgs): string {
  const css = classes('pastel-textarea', size !== 'md' && `pastel-textarea--${size}`);
  const attributes = [`id="${id}"`, `class="${css}"`, ...messageAttributes(id, messages)];
  if (rows) attributes.push(`rows="${rows}"`);
  if (disabled) attributes.push('disabled');
  return frame(
    id,
    `<label class="pastel-label" for="${id}">${label}</label>\n  <textarea ${attributes.join(' ')}>${value}</textarea>`,
    messages,
  );
}

export function selectHtml({
  label,
  size = 'md',
  disabled,
  id,
  value,
  options,
  ...messages
}: SelectArgs): string {
  const css = classes('pastel-select', size !== 'md' && `pastel-select--${size}`);
  const attributes = [`id="${id}"`, `class="${css}"`, ...messageAttributes(id, messages)];
  if (disabled) attributes.push('disabled');
  const items = options
    .map((option) => `\n    <option${option === value ? ' selected' : ''}>${option}</option>`)
    .join('');
  return frame(
    id,
    `<label class="pastel-label" for="${id}">${label}</label>\n  <select ${attributes.join(' ')}>${items}\n  </select>`,
    messages,
  );
}

export function checkboxHtml({label, id, checked, disabled, ...messages}: CheckArgs): string {
  const attributes = [
    'class="pastel-checkbox"',
    'type="checkbox"',
    `id="${id}"`,
    ...messageAttributes(id, messages),
  ];
  if (checked) attributes.push('checked');
  if (disabled) attributes.push('disabled');
  return frame(
    id,
    `<label class="pastel-check">\n    <input ${attributes.join(' ')}> ${label}\n  </label>`,
    messages,
  );
}

export function radioGroupHtml({
  legend,
  id,
  name,
  options,
  value,
  disabled,
  hint,
  error,
}: RadioGroupArgs): string {
  const attributes = ['class="pastel-fieldset"', 'role="radiogroup"'];
  if (error) attributes.push(`aria-describedby="${id}-error"`, 'aria-invalid="true"');
  else if (hint) attributes.push(`aria-describedby="${id}-hint"`);
  if (disabled) attributes.push('disabled');
  const radios = options.map(
    (option) =>
      `\n  <label class="pastel-check"><input class="pastel-radio" type="radio" name="${name}" value="${option.value}"${option.value === value ? ' checked' : ''}> ${option.label}</label>`,
  );
  const message = error
    ? `\n  <p class="pastel-error" id="${id}-error">${error}</p>`
    : hint
      ? `\n  <p class="pastel-hint" id="${id}-hint">${hint}</p>`
      : '';
  return `<fieldset ${attributes.join(' ')}>\n  <legend class="pastel-label">${legend}</legend>${radios.join('')}${message}\n</fieldset>`;
}

export function switchHtml({label, id, checked, disabled, ...messages}: CheckArgs): string {
  const attributes = [
    'class="pastel-switch"',
    'type="checkbox"',
    'role="switch"',
    `id="${id}"`,
    ...messageAttributes(id, messages),
  ];
  if (checked) attributes.push('checked');
  if (disabled) attributes.push('disabled');
  return frame(
    id,
    `<label class="pastel-check">\n    <input ${attributes.join(' ')}> ${label}\n  </label>`,
    messages,
  );
}

/** The × icon of alerts and toasts. */
export const closeIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>';

export function closeButtonHtml(label = 'Dismiss'): string {
  return buttonHtml({size: 'sm', icon: true, label, text: closeIcon});
}

export function alertHtml({tone = 'info', title, live, dismissible, text}: AlertArgs): string {
  const css = classes('pastel-alert', tone !== 'info' && `pastel-alert--${tone}`);
  const role = live ? ` role="${tone === 'danger' ? 'alert' : 'status'}"` : '';
  const heading = title ? `\n    <p class="pastel-alert__title">${title}</p>` : '';
  const close = dismissible ? `\n  ${closeButtonHtml()}` : '';
  return `<div class="${css}"${role}>\n  <div class="pastel-alert__content">${heading}\n    <div class="pastel-alert__body">${text}</div>\n  </div>${close}\n</div>`;
}

export function spinnerHtml({
  label = 'Loading',
  size = 'md',
}: {
  label?: string;
  size?: Size;
}): string {
  const css = classes('pastel-spinner', size !== 'md' && `pastel-spinner--${size}`);
  const name = label ? `role="status" aria-label="${label}"` : 'aria-hidden="true"';
  return `<span class="${css}" ${name}></span>`;
}

export function progressHtml({
  label,
  id,
  value,
  max = 100,
  hint,
}: {
  label: string;
  id: string;
  value?: number;
  max?: number;
  hint?: string;
}): string {
  const attributes = [
    'class="pastel-progress"',
    `id="${id}"`,
    `max="${max}"`,
    ...messageAttributes(id, {hint}),
  ];
  if (value !== undefined) attributes.push(`value="${value}"`);
  const percent =
    value === undefined ? '' : `${Math.min(100, Math.max(0, Math.round((value / max) * 100)))}%`;
  return frame(
    id,
    `<label class="pastel-label" for="${id}">${label}</label>\n  <progress ${attributes.join(' ')}>${percent}</progress>`,
    {hint},
  );
}

/** One toast as the Toaster shows it: an alert with a close button. */
export function toastHtml({
  tone = 'info',
  title,
  text,
}: {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  text: string;
}): string {
  const css = classes('pastel-alert', tone !== 'info' && `pastel-alert--${tone}`, 'pastel-toast');
  const heading = title ? `\n    <p class="pastel-alert__title">${title}</p>` : '';
  return `<div class="${css}">\n  <div class="pastel-alert__content">${heading}\n    <div class="pastel-alert__body">${text}</div>\n  </div>\n  ${closeButtonHtml()}\n</div>`;
}

/** A dialog: open it with showModal(). `id` names its title, `actions` are button texts. */
export function dialogHtml({
  id,
  title,
  text,
  actions,
}: {
  id: string;
  title: string;
  text: string;
  actions?: string[];
}): string {
  const row = actions?.length
    ? `\n  <div class="pastel-dialog__actions">\n    ${actions.map((action) => buttonHtml({text: action})).join('\n    ')}\n  </div>`
    : '';
  return `<dialog class="pastel-dialog" aria-labelledby="${id}-title">\n  <div class="pastel-dialog__header">\n    <h2 class="pastel-dialog__title" id="${id}-title">${title}</h2>\n    ${closeButtonHtml('Close')}\n  </div>\n  <div class="pastel-dialog__body">${text}</div>${row}\n</dialog>`;
}

type MenuEntry = string | {text: string; tone?: 'danger'};

/**
 * A menu button and its menu, tied by `--pastel-anchor`. `'---'` is a separator. With `icon`, the
 * button shows only that svg and `label` becomes its `aria-label`.
 */
export function menuHtml({
  id,
  label,
  icon,
  items,
}: {
  id: string;
  label: string;
  icon?: {svg: string};
  items: MenuEntry[];
}): string {
  const anchor = `style="--pastel-anchor: --${id}"`;
  const entries = items.map((entry) => {
    if (entry === '---') return '<hr class="pastel-separator pastel-menu__separator">';
    const {text, tone} = typeof entry === 'string' ? {text: entry, tone: undefined} : entry;
    const css = classes('pastel-menu__item', tone && `pastel-menu__item--${tone}`);
    return `<button class="${css}" type="button" role="menuitem" tabindex="-1">${text}</button>`;
  });
  const trigger = icon
    ? buttonHtml({icon: true, label, text: icon.svg}).replace(
        '<button class="pastel-button pastel-button--icon"',
        '<button class="pastel-button pastel-button--icon pastel-anchor"',
      )
    : `<button class="pastel-button pastel-anchor" type="button">${label}</button>`;
  const button = trigger.replace(
    'type="button"',
    `type="button" id="${id}-button" popovertarget="${id}-menu" aria-haspopup="menu" aria-expanded="false" aria-controls="${id}-menu" ${anchor}`,
  );
  return [
    button,
    `<div class="pastel-menu pastel-menu--anchored" id="${id}-menu" popover="auto" role="menu" tabindex="-1" aria-labelledby="${id}-button" ${anchor}>`,
    ...entries.map((entry) => `  ${entry}`),
    '</div>',
  ].join('\n');
}

/** A tooltip, tied to its element by `aria-describedby` and `--pastel-anchor`. */
export function tooltipHtml({id, text}: {id: string; text: string}): string {
  return `<div class="pastel-tooltip pastel-tooltip--anchored" id="${id}-tooltip" role="tooltip" popover="manual" style="--pastel-anchor: --${id}">${text}</div>`;
}

/** The arrow after an external link, as Link draws it. */
const externalArrow =
  '<svg class="pastel-link__external" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12"></path></svg>';

/** A text link; `external` opens in a new tab and says so to assistive tech. */
export function linkHtml({
  href,
  text,
  muted,
  external,
}: {
  href: string;
  text: string;
  muted?: boolean;
  external?: boolean;
}): string {
  const target = external ? ' target="_blank" rel="noopener noreferrer"' : '';
  const after = external
    ? `&nbsp;${externalArrow}<span class="pastel-link__hint">(opens in a new tab)</span>`
    : '';
  return `<a class="${classes('pastel-link', muted && 'pastel-link--muted')}" href="${href}"${target}>${text}${after}</a>`;
}

/** A line between two parts: an <hr>, a vertical line, or a word between two lines. */
export function separatorHtml({
  orientation,
  label,
}: {orientation?: 'horizontal' | 'vertical'; label?: string} = {}): string {
  if (label) {
    return `<div class="pastel-separator pastel-separator--label" role="separator">${label}</div>`;
  }
  if (orientation === 'vertical') {
    return '<div class="pastel-separator pastel-separator--vertical" role="separator" aria-orientation="vertical"></div>';
  }
  return '<hr class="pastel-separator">';
}

/**
 * Tabs: each tab names its panel, and only the chosen tab is in the tab order.
 * The arrow keys are up to your script.
 */
export function tabsHtml({
  id,
  label,
  tabs,
  selected = 0,
}: {
  id: string;
  label: string;
  tabs: {value: string; label: string; panel: string; disabled?: boolean}[];
  selected?: number;
}): string {
  const buttons = tabs.map(({value, label: text, disabled}, index) => {
    const chosen = index === selected;
    return `    <button type="button" class="pastel-tabs__tab" role="tab" id="${id}-tab-${value}" aria-selected="${chosen}" aria-controls="${id}-panel-${value}" tabindex="${chosen ? 0 : -1}"${disabled ? ' disabled' : ''}>${text}</button>`;
  });
  const panels = tabs.map(
    ({value, panel}, index) =>
      `  <div class="pastel-tabs__panel" role="tabpanel" id="${id}-panel-${value}" aria-labelledby="${id}-tab-${value}" tabindex="0"${index === selected ? '' : ' hidden'}>${panel}</div>`,
  );
  return `<div class="pastel-tabs">
  <div class="pastel-tabs__list" role="tablist" aria-label="${label}">
${buttons.join('\n')}
  </div>
${panels.join('\n')}
</div>`;
}

/** Where the page sits: links to the pages above it, then the current page. */
export function breadcrumbHtml({items}: {items: {label: string; href?: string}[]}): string {
  const entries = items.map(({label, href}, index) =>
    index === items.length - 1
      ? `    <li class="pastel-breadcrumb__item"><span aria-current="page">${label}</span></li>`
      : href
        ? `    <li class="pastel-breadcrumb__item"><a class="pastel-link pastel-link--muted" href="${href}">${label}</a></li>`
        : `    <li class="pastel-breadcrumb__item"><span>${label}</span></li>`,
  );
  return `<nav class="pastel-breadcrumb" aria-label="Breadcrumb">
  <ol class="pastel-breadcrumb__list">
${entries.join('\n')}
  </ol>
</nav>`;
}

/** The pages to show, as the Svelte Pagination works them out. */
function paginationPages(page: number, count: number): (number | 'gap')[] {
  const range = (from: number, to: number) =>
    Array.from({length: to - from + 1}, (_, index) => from + index);
  if (count <= 7) return range(1, count);
  if (page <= 4) return [...range(1, 5), 'gap', count];
  if (page >= count - 3) return [1, 'gap', ...range(count - 4, count)];
  return [1, 'gap', page - 1, page, page + 1, 'gap', count];
}

/** Links to the pages of a long list, with Previous and Next at the ends. */
export function paginationHtml({
  page,
  count,
  href,
}: {
  page: number;
  count: number;
  href: (page: number) => string;
}): string {
  const end = (text: string, to: number) =>
    to < 1 || to > count
      ? `<a class="pastel-pagination__link" role="link" aria-disabled="true">${text}</a>`
      : `<a class="pastel-pagination__link" href="${href(to)}">${text}</a>`;
  const items = paginationPages(page, count).map((item) =>
    item === 'gap'
      ? '<span class="pastel-pagination__gap" aria-hidden="true">…</span>'
      : `<a class="pastel-pagination__link" href="${href(item)}"${item === page ? ' aria-current="page"' : ''}>${item}</a>`,
  );
  const entries = [end('Previous', page - 1), ...items, end('Next', page + 1)];
  return `<nav class="pastel-pagination" aria-label="Pagination">
  <ul class="pastel-pagination__list">
${entries.map((entry) => `    <li>${entry}</li>`).join('\n')}
  </ul>
</nav>`;
}

/** Rows of the same kind; `start` and `end` are HTML, `href` makes the whole row a link. */
export function listHtml({
  items,
}: {
  items: {title: string; description?: string; href?: string; start?: string; end?: string}[];
}): string {
  const rows = items.map(({title, description, href, start, end}) => {
    const parts = [
      start && `<div class="pastel-list__start">${start}</div>`,
      `<div class="pastel-list__content"><p class="pastel-list__title">${title}</p>${description ? `<p class="pastel-list__description">${description}</p>` : ''}</div>`,
      end && `<div class="pastel-list__end">${end}</div>`,
    ].filter(Boolean);
    const row = href
      ? `<a class="pastel-list__row pastel-list__link" href="${href}">${parts.join('')}</a>`
      : `<div class="pastel-list__row">${parts.join('')}</div>`;
    return `  <li class="pastel-list__item">${row}</li>`;
  });
  return `<ul class="pastel-list">\n${rows.join('\n')}\n</ul>`;
}

/** A table in a region that scrolls it sideways; `numeric` lists the columns of numbers. */
export function tableHtml({
  id,
  caption,
  head,
  rows,
  numeric = [],
  compact,
}: {
  id: string;
  caption: string;
  head: string[];
  rows: string[][];
  numeric?: number[];
  compact?: boolean;
}): string {
  const num = (index: number) => (numeric.includes(index) ? ' class="pastel-table__num"' : '');
  const header = head.map((text, index) => `<th scope="col"${num(index)}>${text}</th>`).join('');
  const body = rows
    .map(
      (cells) =>
        `      <tr>${cells.map((text, index) => `<td${num(index)}>${text}</td>`).join('')}</tr>`,
    )
    .join('\n');
  return `<div class="pastel-table-scroll" role="region" aria-labelledby="${id}-caption" tabindex="0">
  <table class="${classes('pastel-table', compact && 'pastel-table--compact')}">
    <caption id="${id}-caption">${caption}</caption>
    <thead>
      <tr>${header}</tr>
    </thead>
    <tbody>
${body}
    </tbody>
  </table>
</div>`;
}
