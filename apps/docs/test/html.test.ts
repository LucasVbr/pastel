import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Dialog,
  Field,
  Link,
  Pagination,
  Progress,
  Separator,
  Spinner,
  Switch,
  Textarea,
  Toaster,
  dismissToast,
  toast,
} from '@lucasvbr/pastel-svelte';
import {render} from '@testing-library/svelte';
import {createRawSnippet, flushSync} from 'svelte';
import {describe, expect, test} from 'vitest';
import {
  alertHtml,
  avatarHtml,
  badgeHtml,
  breadcrumbHtml,
  buttonHtml,
  cardHtml,
  checkboxHtml,
  dialogHtml,
  fieldHtml,
  linkHtml,
  listHtml,
  menuHtml,
  paginationHtml,
  progressHtml,
  radioGroupHtml,
  selectHtml,
  separatorHtml,
  spinnerHtml,
  switchHtml,
  tableHtml,
  tabsHtml,
  textareaHtml,
  toastHtml,
  tooltipHtml,
} from '../src/html.ts';
import ActionsMenu from './ActionsMenu.svelte';
import FruitGroup from './FruitGroup.svelte';
import FruitSelect from './FruitSelect.svelte';
import IconMenu from './IconMenu.svelte';
import PlansTable from './PlansTable.svelte';
import SettingsTabs from './SettingsTabs.svelte';
import SettingsTip from './SettingsTip.svelte';
import TeamList from './TeamList.svelte';

const text = (value: string) => createRawSnippet(() => ({render: () => `<span>${value}</span>`}));

/** Tag, sorted attributes, input value and text of every element: what a reader of the HTML sees. */
function canonical(root: ParentNode): string {
  return [...root.childNodes]
    .map((node) => {
      // Text next to elements counts too, such as a link's text before its arrow.
      if (node.nodeType === Node.TEXT_NODE) {
        const value = (node.textContent ?? '').trim();
        return value && root.children.length ? value : '';
      }
      if (!(node instanceof Element)) return '';
      const el = node;
      // The test snippet wraps children in a bare <span>: read it as text.
      if (el.localName === 'span' && !el.attributes.length) return el.textContent ?? '';
      // Svelte sets value, checked and the chosen option as properties, not
      // attributes: compare the state, whatever wrote it.
      const state = new Set(['value', 'checked', 'selected']);
      const attributes = [...el.attributes]
        .filter((a) => !state.has(a.name))
        .map((a) => `${a.name}="${a.value}"`)
        .sort();
      const control =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement;
      if (control && el.value) attributes.push(`value="${el.value}"`);
      if (el instanceof HTMLInputElement && el.checked) attributes.push('checked');
      if (el instanceof HTMLOptionElement) attributes.push(`value="${el.value}"`);
      if (el instanceof HTMLProgressElement) {
        attributes.push(el.position === -1 ? 'indeterminate' : `value="${el.value}"`);
      }
      const inner =
        el instanceof HTMLTextAreaElement ? '' : canonical(el) || (el.textContent ?? '').trim();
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

describe('linkHtml', () => {
  test.each([
    {href: '/docs', text: 'Docs'},
    {href: '/', text: 'Home', muted: true},
    {href: 'https://svelte.dev', text: 'Svelte', external: true},
  ])('matches Link %o', (args) => {
    const {text: label, ...props} = args;
    const {container} = render(Link, {...props, children: text(label)});
    same(linkHtml(args), container);
  });
});

describe('separatorHtml', () => {
  test.each([{}, {orientation: 'vertical'}, {label: 'or'}] as const)(
    'matches Separator %o',
    (args) => {
      const {container} = render(Separator, args);
      same(separatorHtml(args), container);
    },
  );
});

describe('tabsHtml', () => {
  test('matches Tabs', () => {
    const {container} = render(SettingsTabs);
    const id = container.querySelector('[role="tab"]')?.id.replace(/-tab-profile$/, '') ?? '';
    const html = tabsHtml({
      id,
      label: 'Settings',
      tabs: [
        {value: 'profile', label: 'Profile', panel: 'Your name and photo.'},
        {value: 'security', label: 'Security', panel: 'Your password.'},
        {value: 'billing', label: 'Billing', panel: 'Your plan.', disabled: true},
      ],
    });
    same(html, container);
  });
});

describe('breadcrumbHtml', () => {
  test('matches Breadcrumb', () => {
    const items = [
      {label: 'Home', href: '/'},
      {label: 'Projects', href: '/projects'},
      {label: 'Pastel'},
    ];
    const {container} = render(Breadcrumb, {items});
    same(breadcrumbHtml({items}), container);
  });

  test('matches Breadcrumb with an item above that has no address', () => {
    const items = [{label: 'Home', href: '/'}, {label: 'Archive'}, {label: 'Post'}];
    const {container} = render(Breadcrumb, {items});
    same(breadcrumbHtml({items}), container);
  });
});

describe('paginationHtml', () => {
  const href = (page: number) => `?page=${page}`;
  test.each([
    [1, 3],
    [5, 10],
    [10, 10],
    [2, 8],
  ])('matches Pagination at page %i of %i', (page, count) => {
    const {container} = render(Pagination, {page, count, href});
    same(paginationHtml({page, count, href}), container);
  });
});

describe('listHtml', () => {
  test('matches List', () => {
    const {container} = render(TeamList);
    const html = listHtml({
      items: [
        {
          title: 'Ada Lovelace',
          description: 'ada@example.com',
          start: '<span class="pastel-avatar">AL</span>',
          end: badgeHtml({tone: 'success', text: 'Owner'}),
        },
        {title: 'Billing', description: 'Your plan and invoices', href: '/billing'},
      ],
    });
    same(html, container);
  });
});

describe('tableHtml', () => {
  test('matches Table', () => {
    const {container} = render(PlansTable);
    const id = container.querySelector('caption')?.id.replace(/-caption$/, '') ?? '';
    const html = tableHtml({
      id,
      caption: 'Plans',
      head: ['Plan', 'Price'],
      rows: [
        ['Hobby', '0'],
        ['Pro', '20'],
      ],
      numeric: [1],
      compact: true,
    });
    same(html, container);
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
    {label: 'Email', id: 'email', hint: 'Never shared.'},
    {label: 'Email', id: 'email', hint: 'Never shared.', error: 'Enter an email address.'},
  ] as const)('matches Field %o', (args) => {
    const {container} = render(Field, args);
    same(fieldHtml(args), container);
  });
});

describe('textareaHtml', () => {
  test.each([
    {label: 'Message', id: 'message'},
    {label: 'Message', id: 'message', size: 'lg', value: 'Hello', rows: 5},
    {label: 'Message', id: 'message', disabled: true, hint: 'Markdown works.'},
    {label: 'Message', id: 'message', error: 'Too short.'},
  ] as const)('matches Textarea %o', (args) => {
    const {container} = render(Textarea, args);
    same(textareaHtml(args), container);
  });
});

describe('selectHtml', () => {
  // A raw snippet keeps only its first element: the options come from a component.
  const options = ['Apple', 'Pear', 'Plum'];
  test.each([
    {label: 'Fruit', id: 'fruit'},
    {label: 'Fruit', id: 'fruit', value: 'Pear', size: 'sm'},
    {label: 'Fruit', id: 'fruit', disabled: true, hint: 'Pick one.'},
    {label: 'Fruit', id: 'fruit', value: 'Plum', error: 'Not in season.'},
  ] as const)('matches Select %o', (args) => {
    const {container} = render(FruitSelect, args);
    same(selectHtml({...args, options}), container);
  });
});

describe('checkboxHtml', () => {
  test.each([
    {label: 'I accept the terms', id: 'terms'},
    {label: 'I accept the terms', id: 'terms', checked: true},
    {label: 'News', id: 'news', disabled: true, hint: 'Once a month.'},
    {label: 'I accept the terms', id: 'terms', error: 'Accept the terms to go on.'},
  ] as const)('matches Checkbox %o', (args) => {
    const {container} = render(Checkbox, args);
    same(checkboxHtml(args), container);
  });
});

describe('radioGroupHtml', () => {
  // The group needs a generated id: read it from the rendered fieldset.
  const options = [
    {value: 'home', label: 'At home'},
    {value: 'shop', label: 'In a shop'},
  ];
  test.each([
    {legend: 'Delivery', name: 'delivery'},
    {legend: 'Delivery', name: 'delivery', value: 'shop'},
    {legend: 'Delivery', name: 'delivery', disabled: true, hint: 'Free either way.'},
    {legend: 'Delivery', name: 'delivery', error: 'Choose where to deliver.'},
  ] as const)('matches RadioGroup %o', (args) => {
    const {container} = render(FruitGroup, {...args, options});
    const id = container.querySelector('p')?.id.replace(/-(hint|error)$/, '') ?? 'delivery';
    same(radioGroupHtml({...args, id, options}), container);
  });
});

describe('switchHtml', () => {
  test.each([
    {label: 'Dark mode', id: 'dark'},
    {label: 'Dark mode', id: 'dark', checked: true},
    {label: 'Backups', id: 'backups', disabled: true, hint: 'Every night.'},
    {label: 'Backups', id: 'backups', error: 'Backups need a plan.'},
  ] as const)('matches Switch %o', (args) => {
    const {container} = render(Switch, args);
    same(switchHtml(args), container);
  });
});

describe('alertHtml', () => {
  test.each([
    {text: 'Your changes are saved.'},
    {tone: 'danger', title: 'Payment declined', text: 'Your card has expired.'},
    {tone: 'warning', live: true, text: 'Your session ends in 5 minutes.'},
    {tone: 'success', dismissible: true, text: 'Invitation sent.'},
  ] as const)('matches Alert %o', ({text: content, ...args}) => {
    const {container} = render(Alert, {...args, children: text(content)});
    same(alertHtml({...args, text: content}), container);
  });
});

describe('spinnerHtml', () => {
  test.each([{}, {size: 'sm'}, {label: 'Sending', size: 'lg'}, {label: ''}] as const)(
    'matches Spinner %o',
    (args) => {
      const {container} = render(Spinner, args);
      same(spinnerHtml(args), container);
    },
  );
});

describe('progressHtml', () => {
  test.each([
    {label: 'Upload', id: 'upload', value: 40},
    {label: 'Steps', id: 'steps', value: 2, max: 5, hint: '2 of 5 steps.'},
    {label: 'Upload', id: 'upload'},
  ] as const)('matches Progress %o', (args) => {
    const {container} = render(Progress, args);
    same(progressHtml(args), container);
  });
});

describe('toastHtml', () => {
  test.each([
    {text: 'Saved.'},
    {tone: 'danger', title: 'Payment declined', text: 'Your card has expired.'},
  ] as const)('matches a toast of the Toaster %o', ({tone, title, text: message}) => {
    dismissToast();
    const {container} = render(Toaster);
    (tone ? toast[tone] : toast)(message, {title});
    flushSync();
    // data-toast is the Toaster's own bookkeeping, not something to write by hand.
    const shown = document.createElement('div');
    const item = container.querySelector('.pastel-toast')?.cloneNode(true) as HTMLElement;
    item.removeAttribute('data-toast');
    shown.append(item);
    same(toastHtml({tone, title, text: message}), shown);
    dismissToast();
  });
});

describe('dialogHtml', () => {
  test.each([
    {title: 'Delete the project?', text: 'This cannot be undone.'},
    {title: 'Delete the project?', text: 'This cannot be undone.', actions: ['Delete']},
  ] as const)('matches Dialog %o', ({actions, text: content, title}) => {
    const {container} = render(Dialog, {
      title,
      children: text(content),
      actions: actions && createRawSnippet(() => ({render: () => buttonHtml({text: actions[0]})})),
    });
    const id =
      container
        .querySelector('dialog')
        ?.getAttribute('aria-labelledby')
        ?.replace(/-title$/, '') ?? '';
    same(dialogHtml({id, title, text: content, actions: actions && [...actions]}), container);
  });
});

/** In plain HTML the menu is anchored by CSS; the Svelte one places itself. */
function withoutAnchors(html: string) {
  const root = parsed(html);
  for (const el of root.querySelectorAll('[style]')) el.removeAttribute('style');
  for (const name of ['pastel-anchor', 'pastel-menu--anchored', 'pastel-tooltip--anchored']) {
    for (const el of root.querySelectorAll(`.${name}`)) el.classList.remove(name);
  }
  return root;
}

describe('menuHtml', () => {
  test('matches Menu', () => {
    const {container} = render(ActionsMenu);
    const id = container.querySelector('[role="menu"]')?.id.replace(/-menu$/, '') ?? '';
    const html = menuHtml({
      id,
      label: 'Actions',
      items: ['Rename', 'Duplicate', '---', {text: 'Delete', tone: 'danger'}],
    });
    expect(canonical(withoutAnchors(html))).toBe(canonical(container));
    expect(html).toContain(`style="--pastel-anchor: --${id}"`);
  });

  test('matches Menu with an icon button', () => {
    const {container} = render(IconMenu);
    const id = container.querySelector('[role="menu"]')?.id.replace(/-menu$/, '') ?? '';
    const html = menuHtml({
      id,
      label: 'More actions',
      icon: {
        svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="19" cy="12" r="2"></circle></svg>',
      },
      items: ['Share', 'Download'],
    });
    expect(html).toContain('pastel-button--icon');
    expect(html).toContain('aria-label="More actions"');
    expect(canonical(withoutAnchors(html))).toBe(canonical(container));
  });
});

describe('tooltipHtml', () => {
  test('matches Tooltip', () => {
    const {container} = render(SettingsTip);
    const id = container.querySelector('[role="tooltip"]')?.id.replace(/-tooltip$/, '') ?? '';
    const button = buttonHtml({icon: true, label: 'Settings', text: '⚙'})
      .replace(
        'class="pastel-button pastel-button--icon"',
        'class="pastel-button pastel-button--icon pastel-anchor"',
      )
      .replace('>⚙', ` aria-describedby="${id}-tooltip" style="--pastel-anchor: --${id}">⚙`);
    const html = `${button}\n${tooltipHtml({id, text: 'Account settings'})}`;
    expect(canonical(withoutAnchors(html))).toBe(canonical(container));
  });
});

describe('canonical', () => {
  test('tells apart a different textarea text, chosen option and checked state', () => {
    const differs = (a: string, b: string) =>
      expect(canonical(parsed(a))).not.toBe(canonical(parsed(b)));
    differs('<textarea>a</textarea>', '<textarea>b</textarea>');
    differs(
      '<select><option>a</option><option selected>b</option></select>',
      '<select><option>a</option><option>b</option></select>',
    );
    differs('<input type="checkbox" checked>', '<input type="checkbox">');
  });

  test('tells apart a different progress value, and a bar without one', () => {
    const differs = (a: string, b: string) =>
      expect(canonical(parsed(a))).not.toBe(canonical(parsed(b)));
    differs(
      '<progress max="100" value="40"></progress>',
      '<progress max="100" value="50"></progress>',
    );
    differs('<progress max="100" value="0"></progress>', '<progress max="100"></progress>');
  });
});
