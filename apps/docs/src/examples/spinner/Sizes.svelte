<script lang="ts">
  import {Button, Spinner} from '@lucasvbr/pastel-svelte';
</script>

<div class="row">
  <Spinner size="sm" />
  <Spinner />
  <Spinner size="lg" />
  <Button disabled><Spinner size="sm" label="" /> Saving…</Button>
</div>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--pastel-space-4);
    align-items: center;
  }
</style>
