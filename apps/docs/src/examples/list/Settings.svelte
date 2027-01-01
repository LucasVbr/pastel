<script lang="ts">
  import {Button, List, ListItem} from '@lucasvbr/pastel-svelte';
</script>

<div class="box">
  <List aria-label="Security">
    <ListItem title="Password" description="Changed three months ago">
      {#snippet end()}<Button size="sm" variant="outline">Change password</Button>{/snippet}
    </ListItem>
    <ListItem title="Passkeys" description="None yet">
      {#snippet end()}<Button size="sm" variant="outline">Add a passkey</Button>{/snippet}
    </ListItem>
  </List>
</div>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 8);
  }
</style>
