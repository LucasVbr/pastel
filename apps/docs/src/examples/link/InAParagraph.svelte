<script lang="ts">
  import {Link} from '@lucasvbr/pastel-svelte';
</script>

<p class="text">
  Pastel works with plain HTML or with Svelte. <Link href="#">Read the guide</Link> to set up the tokens,
  then pick the components you need.
</p>

<style>
  .text {
    max-width: calc(var(--pastel-space-12) * 10);
    margin: 0;
    color: var(--pastel-ink);
    line-height: 1.5;
  }
</style>
