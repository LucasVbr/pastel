<script lang="ts">
  import {Select} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Select label="Small" size="sm">
    <option>Apple</option>
    <option>Pear</option>
    <option>Plum</option>
  </Select>
  <Select label="Medium">
    <option>Apple</option>
    <option>Pear</option>
    <option>Plum</option>
  </Select>
  <Select label="Large" size="lg">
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
