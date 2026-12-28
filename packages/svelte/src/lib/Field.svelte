<script lang="ts">
  import type {HTMLInputAttributes} from 'svelte/elements';
  import type {Size} from './types.ts';

  type Props = {
    label: string;
    size?: Size;
    value?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLInputAttributes, 'class' | 'size' | 'value'>;

  const uid = $props.id();

  let {
    label,
    size = 'md',
    value = $bindable(''),
    id = uid,
    class: className,
    ...rest
  }: Props = $props();
</script>

<label class="pastel-label" for={id}>{label}</label>
<input
  {...rest}
  {id}
  class={['pastel-input', size !== 'md' && `pastel-input--${size}`, className]}
  bind:value
/>
