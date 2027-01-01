<script lang="ts">
  import {Button, Dialog} from '@lucasvbr/pastel-svelte';

  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Delete the project</Button>
<Dialog title="Delete the project?" bind:open>
  <p>Its pages and files are deleted for good.</p>
  {#snippet actions()}
    <Button onclick={() => (open = false)}>Cancel</Button>
    <Button variant="primary" onclick={() => (open = false)}>Delete</Button>
  {/snippet}
</Dialog>
