<script lang="ts">
  import {Textarea} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Textarea label="Small" size="sm" />
  <Textarea label="Medium" />
  <Textarea label="Large" size="lg" />
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-4);
    max-width: 24rem;
  }
</style>
