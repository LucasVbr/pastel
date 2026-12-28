<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';

  type Props = {
    tone?: 'success' | 'warning' | 'danger' | 'info';
    class?: string;
    children?: Snippet;
  } & Omit<HTMLAttributes<HTMLSpanElement>, 'class'>;

  let {tone, class: className, children, ...rest}: Props = $props();
</script>

<span {...rest} class={['pastel-badge', tone && `pastel-badge--${tone}`, className]}>
  {@render children?.()}
</span>
