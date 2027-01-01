<script lang="ts">
  import {Button, Dialog, Field} from '@lucasvbr/pastel-svelte';

  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Rename</Button>
<Dialog title="Rename the project" bind:open>
  <form id="rename" method="dialog">
    <Field label="Name" value="Pastel" />
  </form>
  {#snippet actions()}
    <Button onclick={() => (open = false)}>Cancel</Button>
    <button class="pastel-button pastel-button--primary" form="rename">Save</button>
  {/snippet}
</Dialog>
