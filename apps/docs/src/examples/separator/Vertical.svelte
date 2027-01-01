<script lang="ts">
  import {Separator} from '@lucasvbr/pastel-svelte';
</script>

<div class="box row">
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Blog</span>
  <Separator orientation="vertical" />
  <span>About</span>
</div>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 6);
    color: var(--pastel-ink);
  }

  .row {
    display: flex;
    align-items: center;
  }
</style>
