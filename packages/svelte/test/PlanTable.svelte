<script lang="ts">
  import Table from '../src/lib/Table.svelte';

  type Props = {compact?: boolean; columns?: number; width?: string};

  let {compact, columns = 2, width}: Props = $props();
  const names = $derived(Array.from({length: columns}, (_, index) => `Column ${index + 1}`));
</script>

<div style:width>
  <Table caption="Plans" {compact} data-testid="table">
    <thead>
      <tr>
        {#each names as name (name)}<th scope="col">{name}</th>{/each}
      </tr>
    </thead>
    <tbody>
      <tr>
        {#each names as name (name)}<td>A long cell for {name}</td>{/each}
      </tr>
    </tbody>
  </Table>
</div>
