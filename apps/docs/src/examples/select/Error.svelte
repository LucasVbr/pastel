<script lang="ts">
  import {Select} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Select label="Fruit" value="Plum" error="Plums are out of season: pick another fruit.">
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
