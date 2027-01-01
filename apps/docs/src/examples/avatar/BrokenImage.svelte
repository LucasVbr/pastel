<script lang="ts">
  import {Avatar} from '@lucasvbr/pastel-svelte';

  // Not a picture, so it fails to load; a missing file, such as '/missing.png', does the same
  const missing = 'data:image/png;base64,missing';
</script>

<Avatar src={missing} alt="Lucas" initials="LV" />
