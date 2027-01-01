<script lang="ts">
  import {Button} from '@lucasvbr/pastel-svelte';
</script>

<div class="row">
  <Button variant="primary" disabled>Save</Button>
  <Button variant="outline" href="/" disabled>Disabled link</Button>
</div>

<style>
  .row {
    display: flex;
    gap: var(--pastel-space-3);
    align-items: center;
    flex-wrap: wrap;
  }
</style>
