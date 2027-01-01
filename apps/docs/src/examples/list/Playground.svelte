<script lang="ts">
  import {List, ListItem} from '@lucasvbr/pastel-svelte';
</script>

<div class="box">
  <List>
    <ListItem title="Ada Lovelace" description="ada@example.com" />
    <ListItem title="Grace Hopper" description="grace@example.com" />
  </List>
</div>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 8);
  }
</style>
