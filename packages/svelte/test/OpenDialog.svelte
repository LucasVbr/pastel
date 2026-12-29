<script lang="ts">
  import Dialog from '../src/lib/Dialog.svelte';

  let {dismissible = false, onclose}: {dismissible?: boolean; onclose?: () => void} = $props();
  let open = $state(false);
</script>

<button type="button" onclick={() => (open = true)}>Open</button>
<output>open={open}</output>
<Dialog title="Delete the project?" bind:open {dismissible} {onclose}>
  <p>This cannot be undone.</p>
  <button type="button" onclick={() => (open = false)}>Close from the app</button>
  <form method="dialog"><button>Cancel</button></form>
</Dialog>
