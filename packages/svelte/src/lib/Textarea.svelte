<script lang="ts">
  import type {HTMLTextareaAttributes} from 'svelte/elements';
  import FieldFrame from './FieldFrame.svelte';
  import {messageProps} from './field.ts';
  import type {Size} from './types.ts';

  type Props = {
    label: string;
    size?: Size;
    value?: string;
    /** Help under the textarea. */
    hint?: string;
    /** Replaces the hint and marks the textarea invalid. */
    error?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLTextareaAttributes, 'class' | 'value'>;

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
  <textarea
    {...rest}
    {...a11y}
    {id}
    class={['pastel-textarea', size !== 'md' && `pastel-textarea--${size}`, className]}
    bind:value></textarea>
</FieldFrame>
