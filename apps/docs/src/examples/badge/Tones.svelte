<script lang="ts">
  import {Badge} from '@lucasvbr/pastel-svelte';
</script>

<div class="row">
  <Badge>Draft</Badge>
  <Badge tone="success">Published</Badge>
  <Badge tone="warning">Pending</Badge>
  <Badge tone="danger">Failed</Badge>
  <Badge tone="info">New</Badge>
</div>

<style>
  .row {
    display: flex;
    gap: var(--pastel-space-2);
    flex-wrap: wrap;
  }
</style>
