<script lang="ts">
  import Dialog from '../src/lib/Dialog.svelte';
  import Tooltip from '../src/lib/Tooltip.svelte';

  type Props = {inDialog?: boolean; placement?: 'top' | 'bottom'; style?: string};

  let {inDialog = false, placement, style}: Props = $props();
  let open = $state(true);
</script>

{#snippet tipped()}
  <div {style}>
    <Tooltip text="Account settings" {placement}>
      {#snippet children(target)}
        <button type="button" aria-label="Settings" {...target}>⚙</button>
      {/snippet}
    </Tooltip>
  </div>
{/snippet}

{#if inDialog}
  <Dialog title="Preferences" bind:open>{@render tipped()}</Dialog>
{:else}
  {@render tipped()}
{/if}
<button type="button">Elsewhere</button>
