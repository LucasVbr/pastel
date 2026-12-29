<script lang="ts">
  import Checkbox from '../src/lib/Checkbox.svelte';

  let {startIndeterminate = false}: {startIndeterminate?: boolean} = $props();
  let checked = $state(false);
  // svelte-ignore state_referenced_locally
  let indeterminate = $state(startIndeterminate);
</script>

<Checkbox label="Accept the terms" bind:checked bind:indeterminate />
<output>checked={checked} indeterminate={indeterminate}</output>
