<script lang="ts">
  import {Menu, MenuItem, MenuSeparator} from '@lucasvbr/pastel-svelte';
</script>

<Menu label="Project" variant="outline">
  <MenuItem>Rename</MenuItem>
  <MenuItem>Duplicate</MenuItem>
  <MenuSeparator />
  <MenuItem tone="danger">Delete</MenuItem>
</Menu>
