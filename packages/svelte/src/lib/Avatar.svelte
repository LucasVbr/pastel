<script lang="ts">
  import type {HTMLAttributes} from 'svelte/elements';
  import type {Size} from './types.ts';

  type Props = {
    /** The picture. Without it, or when it fails to load, the initials show instead. */
    src?: string;
    /** Who this is. An empty string marks the avatar as decorative. */
    alt: string;
    initials: string;
    size?: Size;
    class?: string;
  } & Omit<HTMLAttributes<HTMLSpanElement>, 'class'>;

  let {src, alt, initials, size = 'md', class: className, ...rest}: Props = $props();

  // Remember which picture failed: a new src gets its own try.
  let failed = $state<string>();
  const showImage = $derived(src !== undefined && src !== failed);

  const named = $derived(!showImage && alt !== '');
  const a11y = $derived(
    showImage ? {} : named ? {role: 'img', 'aria-label': alt} : {'aria-hidden': 'true' as const},
  );
</script>

<span
  {...rest}
  {...a11y}
  class={['pastel-avatar', size !== 'md' && `pastel-avatar--${size}`, className]}
>
  {#if showImage}
    <img class="pastel-avatar__image" {src} {alt} onerror={() => (failed = src)} />
  {:else}
    {initials}
  {/if}
</span>
