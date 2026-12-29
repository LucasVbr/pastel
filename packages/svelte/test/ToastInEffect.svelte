<script lang="ts">
  import {toast} from '../src/lib/toast.svelte.ts';

  $effect(() => {
    toast('Welcome back.');
  });
</script>
