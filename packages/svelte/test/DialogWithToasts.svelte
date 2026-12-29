<script lang="ts">
  import Dialog from '../src/lib/Dialog.svelte';
  import Toaster from '../src/lib/Toaster.svelte';
  import {toast} from '../src/lib/toast.svelte.ts';

  let open = $state(false);
</script>

<button type="button" onclick={() => toast('Before.', {duration: Infinity})}>Toast before</button>
<button type="button" onclick={() => (open = true)}>Open</button>
<Dialog title="Settings" bind:open>
  <button type="button" onclick={() => toast('Saved.', {duration: Infinity})}>Save</button>
</Dialog>
<Toaster />
