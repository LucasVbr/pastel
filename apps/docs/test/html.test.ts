import {Avatar, Badge, Button, Card, Field} from '@lucasvbr/pastel-svelte';
import {render} from '@testing-library/svelte';
import {createRawSnippet} from 'svelte';
import {describe, expect, test} from 'vitest';
import {avatarHtml, badgeHtml, buttonHtml, cardHtml, fieldHtml} from '../src/html.ts';

const text = (value: string) => createRawSnippet(() => ({render: () => `<span>${value}</span>`}));

/** Tag, sorted attributes, input value and text of every element: what a reader of the HTML sees. */
function canonical(root: ParentNode): string {
  return [...root.children]
    .map((el) => {
      // The test snippet wraps children in a bare <span>: read it as text.
      if (el.localName === 'span' && !el.attributes.length) return el.textContent ?? '';
      const attributes = [...el.attributes]
        .filter((a) => !(el instanceof HTMLInputElement && a.name === 'value'))
        .map((a) => `${a.name}="${a.value}"`)
        .sort();
      if (el instanceof HTMLInputElement && el.value) attributes.push(`value="${el.value}"`);
      const inner = canonical(el) || (el.textContent ?? '').trim();
      return `<${el.localName} ${attributes.join(' ')}>${inner}</${el.localName}>`;
    })
    .join('');
}

const parsed = (html: string) => {
  const template = document.createElement('template');
  template.innerHTML = html;
  return template.content;
};

const same = (html: string, container: HTMLElement) =>
  expect(canonical(parsed(html))).toBe(canonical(container));

describe('buttonHtml', () => {
  test.each([
    {text: 'Save'},
    {variant: 'primary', size: 'sm', text: 'Save'},
    {variant: 'outline', size: 'lg', text: 'Cancel'},
    {href: '/', text: 'Link'},
    {href: '/', disabled: true, text: 'Link'},
    {disabled: true, text: 'Save'},
  ] as const)('matches Button %o', (args) => {
    const {text: label, ...props} = args;
    const {container} = render(Button, {...props, children: text(label)});
    same(buttonHtml(args), container);
  });
});

describe('buttonHtml with icon', () => {
  test.each([
    {label: 'Close'},
    {label: 'Close', variant: 'primary', size: 'sm'},
    {label: 'Settings', variant: 'outline', size: 'lg', href: '/settings'},
  ] as const)('matches an icon Button %o', ({label, ...props}) => {
    const {container} = render(Button, {
      ...props,
      icon: true,
      'aria-label': label,
      children: text('×'),
    });
    same(buttonHtml({...props, icon: true, label, text: '×'}), container);
  });
});

describe('badgeHtml', () => {
  test.each([
    {text: 'Draft'},
    {tone: 'success', text: 'Published'},
    {tone: 'warning', text: 'Pending'},
    {tone: 'danger', text: 'Failed'},
    {tone: 'info', text: 'New'},
  ] as const)('matches Badge %o', (args) => {
    const {text: label, ...props} = args;
    const {container} = render(Badge, {...props, children: text(label)});
    same(badgeHtml(args), container);
  });
});

describe('avatarHtml', () => {
  test.each([
    {src: '/lucas.png', alt: 'Lucas', initials: 'LV'},
    {alt: 'Lucas', initials: 'LV'},
    {src: '', alt: 'Lucas', initials: 'LV'},
    {alt: '', initials: 'LV'},
    {alt: 'Lucas', initials: 'LV', size: 'sm'},
    {src: '/lucas.png', alt: 'Lucas', initials: 'LV', size: 'lg'},
  ] as const)('matches Avatar %o', (args) => {
    const {container} = render(Avatar, args);
    same(avatarHtml(args), container);
  });
});

test('cardHtml matches Card', () => {
  const {container} = render(Card, {children: text('Pastel')});
  same(cardHtml({text: 'Pastel'}), container);
});

describe('fieldHtml', () => {
  test.each([
    {label: 'Project title', id: 'name'},
    {label: 'Search', id: 'name', size: 'sm'},
    {label: 'Search', id: 'name', size: 'lg'},
    {label: 'Project title', id: 'name', disabled: true},
    {label: 'Project title', id: 'name', value: 'Pastel'},
  ] as const)('matches Field %o', (args) => {
    const {container} = render(Field, args);
    same(fieldHtml(args), container);
  });
});
