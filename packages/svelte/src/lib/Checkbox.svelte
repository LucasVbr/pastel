<script lang="ts">
  import type {HTMLInputAttributes} from 'svelte/elements';
  import FieldFrame from './FieldFrame.svelte';
  import {messageProps} from './field.ts';

  type Props = {
    label: string;
    checked?: boolean;
    /** Neither checked nor unchecked, such as "select all" over a partial list. */
    indeterminate?: boolean;
    /** Help under the checkbox. */
    hint?: string;
    /** Replaces the hint and marks the checkbox invalid. */
    error?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLInputAttributes, 'class' | 'type' | 'checked' | 'indeterminate'>;

  const uid = $props.id();

  let {
    label,
    checked = $bindable(false),
    indeterminate = $bindable(false),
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
  <label class="pastel-check">
    <input
      {...rest}
      {...a11y}
      {id}
      type="checkbox"
      class={['pastel-checkbox', className]}
      bind:checked
      bind:indeterminate
    />
    {label}
  </label>
</FieldFrame>
