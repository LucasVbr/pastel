<script lang="ts">
  import {Avatar, Button} from '@lucasvbr/pastel-svelte';
</script>

<div class="column">
  {#each ['sm', 'md', 'lg'] as const as size (size)}
    <div class="row">
      <Avatar alt="Lucas" initials="LV" {size} />
      <Button variant="outline" {size}>Follow</Button>
    </div>
  {/each}
</div>

<style>
  .column {
    display: flex;
    flex-direction: column;
    gap: var(--pastel-space-3);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--pastel-space-2);
  }
</style>
