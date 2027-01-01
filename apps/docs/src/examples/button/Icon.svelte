<script lang="ts">
  import {Button} from '@lucasvbr/pastel-svelte';
</script>

<div class="column">
  {#each ['sm', 'md', 'lg'] as const as size (size)}
    <div class="row">
      {#each ['default', 'primary', 'outline'] as const as variant (variant)}
        <Button icon aria-label="Close" {variant} {size}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </Button>
      {/each}
    </div>
  {/each}
</div>

<style>
  .column {
    display: flex;
    flex-direction: column;
    gap: var(--pastel-space-3);
  }

  .row {
    display: flex;
    gap: var(--pastel-space-3);
    align-items: center;
    flex-wrap: wrap;
  }
</style>
