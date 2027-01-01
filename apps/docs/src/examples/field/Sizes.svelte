<script lang="ts">
  import {Field} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <div><Field label="Small" size="sm" /></div>
  <div><Field label="Medium" /></div>
  <div><Field label="Large" size="lg" /></div>
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-4);
    max-width: 20rem;
  }
</style>
