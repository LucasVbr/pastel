<script lang="ts">
  import {Select} from '@lucasvbr/pastel-svelte';
  import type {ComponentProps} from 'svelte';

  let props: ComponentProps<typeof Select> = $props();
</script>

<Select {...props}>
  <option>Apple</option>
  <option>Pear</option>
  <option>Plum</option>
</Select>
