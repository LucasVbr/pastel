<script lang="ts">
  import Field from '../src/lib/Field.svelte';

  let value = $state('');
</script>

<Field label="First" bind:value />
<Field label="Second" />
<output>{value}</output>
