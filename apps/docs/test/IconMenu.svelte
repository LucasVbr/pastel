<script lang="ts">
  import {Menu, MenuItem} from '@lucasvbr/pastel-svelte';
</script>

<Menu label="More actions" icon>
  {#snippet trigger()}
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle
        cx="19"
        cy="12"
        r="2"
      />
    </svg>
  {/snippet}
  <MenuItem>Share</MenuItem>
  <MenuItem>Download</MenuItem>
</Menu>
