<script lang="ts">
  import type {HTMLAttributes} from 'svelte/elements';
  import {currentPage, pages} from './pagination.ts';

  type Props = {
    /** The current page, from 1. */
    page: number;
    /** How many pages there are. With one or none, nothing is shown. */
    count: number;
    /** The address of a page, such as `(page) => `?page=${page}``. */
    href: (page: number) => string;
    /** Names the navigation for assistive tech. */
    label?: string;
    previousLabel?: string;
    nextLabel?: string;
    class?: string;
  } & Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'>;

  let {
    page,
    count,
    href,
    label = 'Pagination',
    previousLabel = 'Previous',
    nextLabel = 'Next',
    class: className,
    ...rest
  }: Props = $props();

  const items = $derived(pages(page, count));
  const current = $derived(currentPage(page, count));
  const total = $derived(Number.isFinite(count) ? Math.floor(count) : 0);
</script>

{#snippet end(text: string, to: number)}
  {#if to < 1 || to > total}
    <!-- Shown so the bar keeps its shape, going nowhere. -->
    <a class="pastel-pagination__link" role="link" aria-disabled="true">{text}</a>
  {:else}
    <a class="pastel-pagination__link" href={href(to)}>{text}</a>
  {/if}
{/snippet}

{#if total > 1}
  <nav {...rest} class={['pastel-pagination', className]} aria-label={label}>
    <ul class="pastel-pagination__list">
      <li>{@render end(previousLabel, current - 1)}</li>
      {#each items as item, index (index)}
        <li>
          {#if item === 'gap'}
            <span class="pastel-pagination__gap" aria-hidden="true">…</span>
          {:else}
            <a
              class="pastel-pagination__link"
              href={href(item)}
              aria-current={item === current ? 'page' : undefined}
            >
              {item}
            </a>
          {/if}
        </li>
      {/each}
      <li>{@render end(nextLabel, current + 1)}</li>
    </ul>
  </nav>
{/if}
