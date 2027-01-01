<script lang="ts">
  import {Alert, Button} from '@lucasvbr/pastel-svelte';

  let open = $state(true);
</script>

<div class="stack">
  <Alert tone="success" dismissible bind:open>Invitation sent.</Alert>
  {#if !open}<Button onclick={() => (open = true)}>Show it again</Button>{/if}
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
    justify-items: start;
  }

  .stack > :global(.pastel-alert) {
    justify-self: stretch;
  }
</style>
