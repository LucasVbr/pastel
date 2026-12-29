<script lang="ts">
  import List from '../src/lib/List.svelte';
  import ListItem from '../src/lib/ListItem.svelte';
</script>

<List aria-label="People">
  <ListItem title="Ada Lovelace" description="Owner">
    {#snippet start()}<span data-testid="avatar">AL</span>{/snippet}
    {#snippet end()}<button type="button">Remove</button>{/snippet}
  </ListItem>
  <ListItem title="Grace Hopper" href="/people/grace" description="Can edit" />
  <ListItem title="Alan Turing">Joined <strong>today</strong></ListItem>
</List>
