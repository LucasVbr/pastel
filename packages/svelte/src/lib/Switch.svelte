<script lang="ts">
  import type {HTMLInputAttributes} from 'svelte/elements';
  import FieldFrame from './FieldFrame.svelte';
  import {messageProps} from './field.ts';

  type Props = {
    label: string;
    checked?: boolean;
    /** Help under the switch. */
    hint?: string;
    /** Replaces the hint and marks the switch invalid. */
    error?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLInputAttributes, 'class' | 'type' | 'checked' | 'role'>;

  const uid = $props.id();

  let {
    label,
    checked = $bindable(false),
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
      role="switch"
      class={['pastel-switch', className]}
      bind:checked
    />
    {label}
  </label>
</FieldFrame>
