<script lang="ts">
  import type {HTMLAttributes} from 'svelte/elements';
  import Link from './Link.svelte';

  type Props = {
    /** From the top page down; the last one is the current page. */
    items: {label: string; href?: string}[];
    /** Names the navigation for assistive tech. */
    label?: string;
    class?: string;
  } & Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'>;

  let {items, label = 'Breadcrumb', class: className, ...rest}: Props = $props();
</script>

<nav {...rest} class={['pastel-breadcrumb', className]} aria-label={label}>
  <ol class="pastel-breadcrumb__list">
    {#each items as item, index (index)}
      <li class="pastel-breadcrumb__item">
        {#if index === items.length - 1}
          <span aria-current="page">{item.label}</span>
        {:else if item.href}
          <Link href={item.href} muted>{item.label}</Link>
        {:else}
          <span>{item.label}</span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
