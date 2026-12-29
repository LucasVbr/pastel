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
type FieldArgs = {label: string; size?: Size; disabled?: boolean; id: string; value?: string};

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

export function fieldHtml({label, size = 'md', disabled, id, value}: FieldArgs): string {
  const css = classes('pastel-input', size !== 'md' && `pastel-input--${size}`);
  const attributes = [`id="${id}"`, `class="${css}"`];
  if (value) attributes.push(`value="${value}"`);
  if (disabled) attributes.push('disabled');
  return `<label class="pastel-label" for="${id}">${label}</label>\n<input ${attributes.join(' ')}>`;
}
