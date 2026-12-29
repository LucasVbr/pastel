<script lang="ts">
  import Dialog from '../src/lib/Dialog.svelte';
  import Toaster from '../src/lib/Toaster.svelte';
  import {toast} from '../src/lib/toast.svelte.ts';

  let open = $state(false);
  let inner = $state(false);
</script>

<button type="button" onclick={() => toast('Before.', {duration: Infinity})}>Toast before</button>
<button type="button" onclick={() => toast('Timed.', {duration: 1500})}>Toast timed</button>
<button type="button" onclick={() => (open = true)}>Open</button>
<Dialog title="Settings" bind:open>
  <button type="button" onclick={() => toast('Saved.', {duration: Infinity})}>Save</button>
  <button type="button" onclick={() => (inner = true)}>Open inner</button>
  <Dialog title="Inner" bind:open={inner}>
    <button type="button" onclick={() => toast('Inner.', {duration: Infinity})}>Inner save</button>
  </Dialog>
</Dialog>
<Toaster />
