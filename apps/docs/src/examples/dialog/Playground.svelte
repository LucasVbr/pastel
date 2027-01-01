<script lang="ts">
  import {Button, Dialog} from '@lucasvbr/pastel-svelte';

  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Open</Button>
<Dialog title="What is new" dismissible={false} closeLabel="Close" bind:open>
  <p>Pastel 0.6 adds dialogs, menus and tooltips.</p>
</Dialog>
