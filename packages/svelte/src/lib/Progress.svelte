<script lang="ts">
  import type {HTMLProgressAttributes} from 'svelte/elements';
  import FieldFrame from './FieldFrame.svelte';
  import {messageProps} from './field.ts';

  type Props = {
    label: string;
    /** Leave it out while you cannot say how far along it is. */
    value?: number;
    max?: number;
    /** Help under the bar. */
    hint?: string;
    id?: string;
    class?: string;
  } & Omit<HTMLProgressAttributes, 'class' | 'value' | 'max' | 'children'>;

  const uid = $props.id();

  let {
    label,
    value,
    max = 100,
    hint,
    id = uid,
    class: className,
    'aria-describedby': describedBy,
    ...rest
  }: Props = $props();

  const a11y = $derived(messageProps(id, {hint}, describedBy));
  const percent = $derived(
    value === undefined ? '' : `${Math.min(100, Math.max(0, Math.round((value / max) * 100)))}%`,
  );
</script>

<FieldFrame {id} {hint}>
  <label class="pastel-label" for={id}>{label}</label>
  <!-- Two elements: setting value back to undefined on a <progress> writes 0, not indeterminate. -->
  {#if value === undefined}
    <progress {...rest} {...a11y} {id} class={['pastel-progress', className]} {max}></progress>
  {:else}
    <progress {...rest} {...a11y} {id} class={['pastel-progress', className]} {max} {value}>
      {percent}
    </progress>
  {/if}
</FieldFrame>
