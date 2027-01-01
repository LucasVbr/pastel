<script lang="ts">
  import {Pagination} from '@lucasvbr/pastel-svelte';
</script>

<div class="stack">
  <Pagination page={1} count={20} href={(page) => `?page=${page}#example-long`} />
  <Pagination page={10} count={20} href={(page) => `?page=${page}#example-long`} />
  <Pagination page={20} count={20} href={(page) => `?page=${page}#example-long`} />
</div>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
  }
</style>
