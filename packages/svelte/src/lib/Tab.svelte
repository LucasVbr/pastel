<script lang="ts">
  import {onDestroy, type Snippet} from 'svelte';
  import type {HTMLButtonAttributes} from 'svelte/elements';
  import {getTabs} from './tabs-context.ts';

  type Props = {
    /** Ties the tab to the TabPanel with the same value. */
    value: string;
    disabled?: boolean;
    class?: string;
    children: Snippet;
  } & Omit<HTMLButtonAttributes, 'class' | 'children' | 'value' | 'disabled' | 'type' | 'role'>;

  let {value, disabled = false, class: className, children, onclick, ...rest}: Props = $props();

  const tabs = getTabs();
  onDestroy(
    tabs.register({
      get value() {
        return value;
      },
      get disabled() {
        return disabled;
      },
    }),
  );

  const selected = $derived(tabs.value === value);
</script>

<button
  {...rest}
  type="button"
  class={['pastel-tabs__tab', className]}
  role="tab"
  id={tabs.id('tab', value)}
  aria-selected={selected}
  aria-controls={tabs.id('panel', value)}
  tabindex={selected ? 0 : -1}
  {disabled}
  onclick={(event) => {
    onclick?.(event);
    if (!event.defaultPrevented) tabs.select(value);
  }}
>
  {@render children()}
</button>
