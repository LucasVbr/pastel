<script lang="ts">
  import type {Snippet} from 'svelte';

  type Props = {id: string; hint?: string; error?: string; children: Snippet};

  let {id, hint, error, children}: Props = $props();
</script>

<!-- Internal: a label, its control and the hint or error, stacked. -->
<div class="pastel-field">
  {@render children()}
  {#if error}
    <p class="pastel-error" id="{id}-error">{error}</p>
  {:else if hint}
    <p class="pastel-hint" id="{id}-hint">{hint}</p>
  {/if}
</div>
