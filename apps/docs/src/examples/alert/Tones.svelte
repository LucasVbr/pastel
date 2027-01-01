<script lang="ts">
  import {Alert} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Alert title="New version">Pastel 0.4 adds form controls.</Alert>
  <Alert tone="success">Your changes are saved.</Alert>
  <Alert tone="warning">Your session ends in 5 minutes.</Alert>
  <Alert tone="danger" title="Payment declined">Your card has expired: update it.</Alert>
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
  }
</style>
