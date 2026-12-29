<script lang="ts">
  import type {ComponentProps} from 'svelte';
  import Select from '../src/lib/Select.svelte';

  let props: Omit<ComponentProps<typeof Select>, 'label'> = $props();
  let value = $state('pear');
</script>

<Select {...props} label="Fruit" bind:value>
  <option value="apple">Apple</option>
  <option value="pear">Pear</option>
  <option value="plum">Plum</option>
</Select>
<output>{value}</output>
