<script lang="ts">
  import Textarea from '../src/lib/Textarea.svelte';

  let value = $state('');
</script>

<Textarea label="Message" bind:value />
<output>{value}</output>
