<script lang="ts">
  import {Button} from '@lucasvbr/pastel-svelte';
</script>

<div class="row">
  <Button variant="primary" size="sm">Small</Button>
  <Button variant="primary">Medium</Button>
  <Button variant="primary" size="lg">Large</Button>
</div>

<style>
  .row {
    display: flex;
    gap: var(--pastel-space-3);
    align-items: center;
    flex-wrap: wrap;
  }
</style>
