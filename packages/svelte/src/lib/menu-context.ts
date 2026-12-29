import {getContext, setContext} from 'svelte';

/** What a MenuItem needs from its Menu. */
export type MenuContext = {close: () => void};

const key = Symbol('pastel-menu');

export const setMenu = (menu: MenuContext) => setContext(key, menu);

export function getMenu(): MenuContext {
  const menu = getContext<MenuContext | undefined>(key);
  if (!menu) throw new Error('A MenuItem must be inside a Menu.');
  return menu;
}
