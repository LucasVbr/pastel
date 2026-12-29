import {getContext, setContext} from 'svelte';

/** What a Tab, a TabList and a TabPanel need from their Tabs. */
export type TabsContext = {
  readonly value: string | undefined;
  select(value: string): void;
  /** Called as each tab starts: without a value, the first one that can be chosen is. */
  register(value: string, disabled: boolean): void;
  id(kind: 'tab' | 'panel', value: string): string;
};

const key = Symbol('pastel-tabs');

export const setTabs = (tabs: TabsContext) => setContext(key, tabs);

export function getTabs(): TabsContext {
  const tabs = getContext<TabsContext | undefined>(key);
  if (!tabs) throw new Error('<Tab>, <TabList> and <TabPanel> go inside <Tabs>.');
  return tabs;
}
