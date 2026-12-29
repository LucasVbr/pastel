<script lang="ts">
  import type {HTMLInputAttributes} from 'svelte/elements';
  import FieldFrame from './FieldFrame.svelte';
  import {messageProps} from './field.ts';
  import type {Size} from './types.ts';

  type Props = {
    label: string;
    size?: Size;
    value?: string;
    /** Help under the input. */
    hint?: string;
    /** Replaces the hint and marks the input invalid. */
    error?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLInputAttributes, 'class' | 'size' | 'value'>;

  const uid = $props.id();

  let {
    label,
    size = 'md',
    value = $bindable(''),
    hint,
    error,
    id = uid,
    class: className,
    'aria-describedby': describedBy,
    ...rest
  }: Props = $props();

  const a11y = $derived(messageProps(id, {hint, error}, describedBy));
</script>

<FieldFrame {id} {hint} {error}>
  <label class="pastel-label" for={id}>{label}</label>
  <input
    {...rest}
    {...a11y}
    {id}
    class={['pastel-input', size !== 'md' && `pastel-input--${size}`, className]}
    bind:value
  />
</FieldFrame>
