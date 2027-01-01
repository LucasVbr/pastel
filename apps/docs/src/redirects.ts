// Where an old Storybook link leads: `/pastel/?path=/docs/<id>` or `/pastel/?path=/story/<id>`.
// An id is `<page>--<story>`: `components-dialog--form`, `usage-install-import--docs`.
const base = '/pastel/';

/** The pages that are not `components/<name>` or `foundations/<name>`, by Storybook's slug */
const pages: Record<string, string> = {
  introduction: '',
  'usage-install-import': 'usage/install/',
  'usage-tailwind-4': 'usage/tailwind/',
  'usage-themes': 'usage/themes/',
  'usage-font': 'usage/font/',
  'usage-overriding-styles': 'usage/overriding/',
  'foundations-colors': 'foundations/colors/',
  'foundations-radii': 'foundations/radii/',
  'foundations-spaces': 'foundations/spaces/',
  'foundations-typography': 'foundations/typography/',
  'foundations-borders-focus': 'foundations/borders-focus/',
  'foundations-control-heights': 'foundations/control-heights/',
};

const components = [
  'button',
  'badge',
  'card',
  'field',
  'textarea',
  'select',
  'checkbox',
  'radio',
  'switch',
  'alert',
  'toast',
  'spinner',
  'progress',
  'dialog',
  'menu',
  'tooltip',
  'avatar',
  'link',
  'separator',
  'tabs',
  'breadcrumb',
  'pagination',
  'list',
  'table',
];
for (const name of components) pages[`components-${name}`] = `components/${name}/`;

/** The new address of a Storybook id: its page, and its example when it is a story */
export function redirectFor(id: string): string {
  const [page = '', story = 'docs'] = id.split('--');
  if (!Object.hasOwn(pages, page)) return base;
  const path = base + pages[page];
  // The docs page and the playground are the top of the page: each example has its own id.
  if (story === 'docs' || story === 'playground') return path;
  return `${path}#example-${story}`;
}
