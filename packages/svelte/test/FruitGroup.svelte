<script lang="ts">
  import type {ComponentProps} from 'svelte';
  import Radio from '../src/lib/Radio.svelte';
  import RadioGroup from '../src/lib/RadioGroup.svelte';

  let props: Omit<ComponentProps<typeof RadioGroup>, 'legend'> = $props();
  let value = $state('pear');
</script>

<RadioGroup {...props} legend="Fruit" bind:value>
  <Radio value="apple" label="Apple" />
  <Radio value="pear" label="Pear" />
  <Radio value="plum" label="Plum" />
</RadioGroup>
<output>{value}</output>
