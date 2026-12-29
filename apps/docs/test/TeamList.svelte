<script lang="ts">
  import {Badge, List, ListItem} from '@lucasvbr/pastel-svelte';
</script>

<List>
  <ListItem title="Ada Lovelace" description="ada@example.com">
    {#snippet start()}<span class="pastel-avatar">AL</span>{/snippet}
    {#snippet end()}<Badge tone="success">Owner</Badge>{/snippet}
  </ListItem>
  <ListItem title="Billing" description="Your plan and invoices" href="/billing" />
</List>
