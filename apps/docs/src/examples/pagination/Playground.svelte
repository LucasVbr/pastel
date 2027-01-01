<script lang="ts">
  import {Pagination} from '@lucasvbr/pastel-svelte';
</script>

<Pagination page={3} count={5} href={(page) => `?page=${page}#example-playground`} />
