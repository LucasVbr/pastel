<script lang="ts">
  import Alert from '../src/lib/Alert.svelte';

  let {ondismiss}: {ondismiss?: () => void} = $props();
  let open = $state(true);
</script>

<Alert dismissible bind:open {ondismiss}>Saved.</Alert>
<button type="button" onclick={() => (open = true)}>Reopen</button>
<output>open={open}</output>
