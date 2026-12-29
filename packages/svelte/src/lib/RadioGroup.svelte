<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLFieldsetAttributes} from 'svelte/elements';
  import {messageProps} from './field.ts';
  import {setRadioGroup} from './radio-context.ts';

  type Props = {
    /** Names the group, like a label. */
    legend: string;
    value?: string;
    /** Shared by the radios; generated when left out. */
    name?: string;
    /** Help under the options. */
    hint?: string;
    /** Replaces the hint and marks every radio invalid. */
    error?: string;
    class?: string;
    /** The `Radio` elements. */
    children?: Snippet;
  } & Omit<HTMLFieldsetAttributes, 'class'>;

  const uid = $props.id();

  let {
    legend,
    value = $bindable(),
    name,
    hint,
    error,
    class: className,
    'aria-describedby': describedBy,
    children,
    ...rest
  }: Props = $props();

  const describedByIds = $derived(
    messageProps(uid, {hint, error}, describedBy)['aria-describedby'],
  );

  setRadioGroup({
    get name() {
      return name ?? uid;
    },
    get value() {
      return value;
    },
    select(next) {
      value = next;
    },
  });
</script>

<fieldset
  {...rest}
  class={['pastel-fieldset', className]}
  role="radiogroup"
  aria-describedby={describedByIds}
  aria-invalid={error ? 'true' : undefined}
>
  <legend class="pastel-label">{legend}</legend>
  {@render children?.()}
  {#if error}
    <p class="pastel-error" id="{uid}-error">{error}</p>
  {:else if hint}
    <p class="pastel-hint" id="{uid}-hint">{hint}</p>
  {/if}
</fieldset>
