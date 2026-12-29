<script lang="ts">
  import type {HTMLAttributes} from 'svelte/elements';

  type Props = {
    orientation?: 'horizontal' | 'vertical';
    /** A short word between two lines, like "or": never something the person needs. */
    label?: string;
    class?: string;
  } & Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'>;

  let {orientation = 'horizontal', label, class: className, ...rest}: Props = $props();
</script>

{#if label}
  <div
    {...rest}
    class={['pastel-separator', 'pastel-separator--label', className]}
    role="separator"
  >
    {label}
  </div>
{:else if orientation === 'vertical'}
  <div
    {...rest}
    class={['pastel-separator', 'pastel-separator--vertical', className]}
    role="separator"
    aria-orientation="vertical"
  ></div>
{:else}
  <hr {...rest} class={['pastel-separator', className]} />
{/if}
