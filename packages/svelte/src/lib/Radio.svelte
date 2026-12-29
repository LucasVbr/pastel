<script lang="ts">
  import type {HTMLInputAttributes} from 'svelte/elements';
  import {getRadioGroup} from './radio-context.ts';

  type Props = {
    value: string;
    label: string;
    class?: string;
  } & Omit<HTMLInputAttributes, 'class' | 'type' | 'value' | 'name' | 'checked'>;

  let {value, label, class: className, ...rest}: Props = $props();

  const group = getRadioGroup();
</script>

<label class="pastel-check">
  <input
    {...rest}
    type="radio"
    class={['pastel-radio', className]}
    name={group.name}
    {value}
    checked={group.value === value}
    onchange={() => group.select(value)}
  />
  {label}
</label>
