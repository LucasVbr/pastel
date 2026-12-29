<script lang="ts">
  import Dialog from '../src/lib/Dialog.svelte';
  import Menu from '../src/lib/Menu.svelte';
  import MenuItem from '../src/lib/MenuItem.svelte';
  import Tooltip from '../src/lib/Tooltip.svelte';

  let open = $state(true);
  let editing = $state(false);
</script>

<Dialog title="Project" bind:open>
  <Tooltip text="More about the project">
    {#snippet children(target)}
      <Menu label="Project actions" icon {...target}>
        {#snippet trigger()}<svg aria-hidden="true" viewBox="0 0 24 24"></svg>{/snippet}
        <MenuItem onclick={() => (editing = true)}>Edit…</MenuItem>
      </Menu>
    {/snippet}
  </Tooltip>
</Dialog>
<Dialog title="Edit the project" bind:open={editing}><p>Edit</p></Dialog>
