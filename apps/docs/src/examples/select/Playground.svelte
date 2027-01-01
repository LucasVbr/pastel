<script lang="ts">
  import {Select} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Select label="Fruit" size="md" disabled={false} hint="Pick the one you like best.">
    <option>Apple</option>
    <option>Pear</option>
    <option>Plum</option>
  </Select>
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-4);
    max-width: 20rem;
  }
</style>
