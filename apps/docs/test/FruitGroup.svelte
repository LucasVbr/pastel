<script lang="ts">
  import {Radio, RadioGroup} from '@lucasvbr/pastel-svelte';
  import type {ComponentProps} from 'svelte';

  type Props = ComponentProps<typeof RadioGroup> & {options: {value: string; label: string}[]};
  let {options, ...props}: Props = $props();
</script>

<RadioGroup {...props}>
  {#each options as option (option.value)}
    <Radio {...option} />
  {/each}
</RadioGroup>
