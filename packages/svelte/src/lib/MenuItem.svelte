<script lang="ts">
  import type {Snippet} from 'svelte';
  import {getMenu} from './menu-context.ts';

  type Props = {
    onclick?: () => void;
    tone?: 'danger';
    disabled?: boolean;
    class?: string;
    children: Snippet;
  };

  let {onclick, tone, disabled = false, class: className, children}: Props = $props();

  const menu = getMenu();

  function choose() {
    onclick?.();
    menu.close();
  }
</script>

<button
  class={['pastel-menu__item', tone && `pastel-menu__item--${tone}`, className]}
  type="button"
  role="menuitem"
  tabindex="-1"
  {disabled}
  onclick={choose}
>
  {@render children()}
</button>
