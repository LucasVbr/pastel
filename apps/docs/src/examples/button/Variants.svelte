<script lang="ts">
  import {Button} from '@lucasvbr/pastel-svelte';
</script>

<div class="row">
  <Button variant="primary">Save</Button>
  <Button variant="outline">Cancel</Button>
  <Button>More</Button>
</div>

<style>
  .row {
    display: flex;
    gap: var(--pastel-space-3);
    align-items: center;
    flex-wrap: wrap;
  }
</style>
