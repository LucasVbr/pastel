<script lang="ts">
  import {Table} from '@lucasvbr/pastel-svelte';

  const sites = ['links', 'docs', 'api'];
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
</script>

<div class="narrow">
  <Table caption="Visits per month">
    <thead>
      <tr>
        <th scope="col">Site</th>
        {#each months as month (month)}<th scope="col" class="pastel-table__num">{month}</th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each sites as site, row (site)}
        <tr>
          <th scope="row">{site}</th>
          {#each months as month, index (month)}<td class="pastel-table__num">
              {(row + 1) * 1000 + index * 137}
            </td>{/each}
        </tr>
      {/each}
    </tbody>
  </Table>
</div>

<style>
  .narrow {
    max-width: calc(var(--pastel-space-12) * 6);
  }
</style>
