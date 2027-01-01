<script lang="ts">
  import {Separator} from '@lucasvbr/pastel-svelte';
</script>

<div class="box">
  <span>Profile</span>
  <Separator orientation="horizontal" />
  <span>Security</span>
</div>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 6);
    color: var(--pastel-ink);
  }
</style>
