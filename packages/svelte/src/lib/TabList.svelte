<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';
  import {getTabs} from './tabs-context.ts';

  type Props = {
    /** Names the tabs for assistive tech. */
    label: string;
    class?: string;
    children: Snippet;
  } & Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children' | 'role'>;

  let {label, class: className, children, onkeydown: ownkeydown, ...rest}: Props = $props();

  getTabs();

  // The arrows move to the next tab that can be chosen, and choose it.
  function onkeydown(event: KeyboardEvent & {currentTarget: HTMLDivElement}) {
    ownkeydown?.(event);
    if (event.defaultPrevented) return;
    const tabs = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'),
    ];
    const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) return;
    const backwards = getComputedStyle(event.currentTarget).direction === 'rtl';
    const step = {ArrowRight: backwards ? -1 : 1, ArrowLeft: backwards ? 1 : -1}[event.key];
    let next: number | undefined;
    if (step !== undefined) next = (index + step + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  }
</script>

<div
  {...rest}
  class={['pastel-tabs__list', className]}
  role="tablist"
  aria-label={label}
  {onkeydown}
>
  {@render children()}
</div>
