<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';

  type Props = {
    class?: string;
    children: Snippet;
  } & Omit<HTMLAttributes<HTMLUListElement>, 'class' | 'children'>;

  let {class: className, children, ...rest}: Props = $props();
</script>

<ul {...rest} class={['pastel-list', className]}>{@render children()}</ul>
