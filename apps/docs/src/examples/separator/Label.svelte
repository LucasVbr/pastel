<script lang="ts">
  import {Separator} from '@lucasvbr/pastel-svelte';
</script>

<div class="box">
  <span>Sign in with a passkey</span>
  <Separator label="or" />
  <span>Sign in with a password</span>
</div>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 6);
    color: var(--pastel-ink);
  }
</style>
