<script lang="ts">
  import {Checkbox} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Checkbox label="Unchecked" />
  <Checkbox label="Checked" checked />
  <Checkbox label="Indeterminate" indeterminate />
  <Checkbox label="Disabled" disabled />
  <Checkbox label="Disabled and checked" disabled checked />
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
  }
</style>
