<script lang="ts">
  import {Switch} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Switch label="Off" />
  <Switch label="On" checked />
  <Switch label="Disabled" disabled />
  <Switch label="Disabled and on" disabled checked />
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
  }
</style>
