<script lang="ts">
  import Menu from '../src/lib/Menu.svelte';
  import MenuItem from '../src/lib/MenuItem.svelte';
  import MenuSeparator from '../src/lib/MenuSeparator.svelte';

  type Props = {
    onrename?: () => void;
    ondelete?: () => void;
    onmove?: () => void;
    icon?: boolean;
    style?: string;
  };

  let {onrename, ondelete, onmove, icon = false, style}: Props = $props();
</script>

<div {style}>
  {#if icon}
    <Menu label="More actions" icon>
      {#snippet trigger()}<svg aria-hidden="true" viewBox="0 0 24 24"></svg>{/snippet}
      <MenuItem onclick={onrename}>Rename</MenuItem>
    </Menu>
  {:else}
    <Menu label="Actions">
      <MenuItem onclick={onrename}>Rename</MenuItem>
      <MenuItem disabled onclick={onmove}>Move</MenuItem>
      <MenuItem>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem tone="danger" onclick={ondelete}>Delete</MenuItem>
    </Menu>
  {/if}
</div>
<button type="button">After</button>
