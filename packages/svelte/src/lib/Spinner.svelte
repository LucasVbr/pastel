<script lang="ts">
  import type {HTMLAttributes} from 'svelte/elements';
  import type {Size} from './types.ts';

  type Props = {
    /** Its name for assistive tech. An empty label makes it decorative. */
    label?: string;
    size?: Size;
    class?: string;
  } & Omit<HTMLAttributes<HTMLSpanElement>, 'class' | 'children'>;

  let {label = 'Loading', size = 'md', class: className, ...rest}: Props = $props();
</script>

<span
  {...rest}
  class={['pastel-spinner', size !== 'md' && `pastel-spinner--${size}`, className]}
  role={label ? 'status' : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : 'true'}
></span>
