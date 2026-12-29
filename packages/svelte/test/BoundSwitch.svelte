<script lang="ts">
  import Switch from '../src/lib/Switch.svelte';

  let checked = $state(false);
</script>

<Switch label="Dark mode" bind:checked />
<output>{checked}</output>
