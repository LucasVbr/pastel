<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLSelectAttributes} from 'svelte/elements';
  import FieldFrame from './FieldFrame.svelte';
  import {messageProps} from './field.ts';
  import type {Size} from './types.ts';

  type Props = {
    label: string;
    size?: Size;
    value?: string;
    /** Help under the select. */
    hint?: string;
    /** Replaces the hint and marks the select invalid. */
    error?: string;
    id?: string;
    class?: string;
    /** The `<option>` and `<optgroup>` elements. */
    children?: Snippet;
  } & Omit<HTMLSelectAttributes, 'class' | 'size' | 'value' | 'multiple'>;

  const uid = $props.id();

  let {
    label,
    size = 'md',
    value = $bindable(),
    hint,
    error,
    id = uid,
    class: className,
    'aria-describedby': describedBy,
    children,
    ...rest
  }: Props = $props();

  const a11y = $derived(messageProps(id, {hint, error}, describedBy));
</script>

<FieldFrame {id} {hint} {error}>
  <label class="pastel-label" for={id}>{label}</label>
  <select
    {...rest}
    {...a11y}
    {id}
    class={['pastel-select', size !== 'md' && `pastel-select--${size}`, className]}
    bind:value
  >
    {@render children?.()}
  </select>
</FieldFrame>
