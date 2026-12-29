<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLLiAttributes} from 'svelte/elements';

  type Props = {
    title: string;
    description?: string;
    /** The whole row becomes a link: then put no button or link in `end`. */
    href?: string;
    /** Before the text: an avatar, an icon. */
    start?: Snippet;
    /** After the text: a badge, a switch, a chevron. */
    end?: Snippet;
    class?: string;
    /** Takes the place of the description. */
    children?: Snippet;
  } & Omit<HTMLLiAttributes, 'class' | 'children' | 'title'>;

  let {title, description, href, start, end, class: className, children, ...rest}: Props = $props();
</script>

{#snippet row()}
  {#if start}<div class="pastel-list__start">{@render start()}</div>{/if}
  <div class="pastel-list__content">
    <p class="pastel-list__title">{title}</p>
    {#if children}
      <div class="pastel-list__description">{@render children()}</div>
    {:else if description}
      <p class="pastel-list__description">{description}</p>
    {/if}
  </div>
  {#if end}<div class="pastel-list__end">{@render end()}</div>{/if}
{/snippet}

<li {...rest} class={['pastel-list__item', className]}>
  {#if href}
    <a class="pastel-list__row pastel-list__link" {href}>{@render row()}</a>
  {:else}
    <div class="pastel-list__row">{@render row()}</div>
  {/if}
</li>
