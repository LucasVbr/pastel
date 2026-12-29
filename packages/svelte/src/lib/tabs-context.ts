import {getContext, setContext} from 'svelte';

/** A tab as its Tabs sees it: its value, and whether it can be chosen now. */
export type TabEntry = {readonly value: string; readonly disabled: boolean};

/** What a Tab, a TabList and a TabPanel need from their Tabs. */
export type TabsContext = {
  /** The chosen tab: the bound value if it names a tab that can be chosen, else the first one. */
  readonly value: string | undefined;
  select(value: string): void;
  /** Called as each tab starts; returns what to call when it goes away. */
  register(tab: TabEntry): () => void;
  id(kind: 'tab' | 'panel', value: string): string;
};

const key = Symbol('pastel-tabs');

export const setTabs = (tabs: TabsContext) => setContext(key, tabs);

export function getTabs(): TabsContext {
  const tabs = getContext<TabsContext | undefined>(key);
  if (!tabs) throw new Error('<Tab>, <TabList> and <TabPanel> go inside <Tabs>.');
  return tabs;
}
