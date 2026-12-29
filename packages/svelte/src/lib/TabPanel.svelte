<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';
  import {getTabs} from './tabs-context.ts';

  type Props = {
    /** Shown while the Tab with the same value is chosen. */
    value: string;
    class?: string;
    children: Snippet;
  } & Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role'>;

  let {value, class: className, children, ...rest}: Props = $props();

  const tabs = getTabs();
</script>

<div
  {...rest}
  class={['pastel-tabs__panel', className]}
  role="tabpanel"
  id={tabs.id('panel', value)}
  aria-labelledby={tabs.id('tab', value)}
  tabindex="0"
  hidden={tabs.value !== value}
>
  {@render children()}
</div>
