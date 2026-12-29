<script lang="ts">
  import {Tooltip} from '@lucasvbr/pastel-svelte';
</script>

<Tooltip text="Account settings">
  {#snippet children(target)}
    <button
      class="pastel-button pastel-button--icon"
      type="button"
      aria-label="Settings"
      {...target}
    >
      ⚙
    </button>
  {/snippet}
</Tooltip>
