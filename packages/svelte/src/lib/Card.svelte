<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';

  type Props = {
    class?: string;
    children?: Snippet;
  } & Omit<HTMLAttributes<HTMLDivElement>, 'class'>;

  let {class: className, children, ...rest}: Props = $props();
</script>

<div {...rest} class={['pastel-card', className]}>{@render children?.()}</div>
