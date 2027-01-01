<script lang="ts">
  import {Badge, Table} from '@lucasvbr/pastel-svelte';

  const deploys = [
    {site: 'links', status: 'Live', duration: 42, size: 1.2},
    {site: 'docs', status: 'Live', duration: 87, size: 8.4},
    {site: 'api', status: 'Failed', duration: 13, size: 0.6},
  ];
</script>

<Table caption="Deploys this week" compact>
  <thead>
    <tr>
      <th scope="col">Site</th>
      <th scope="col">Status</th>
      <th scope="col" class="pastel-table__num">Duration (s)</th>
      <th scope="col" class="pastel-table__num">Size (MB)</th>
    </tr>
  </thead>
  <tbody>
    {#each deploys as deploy (deploy.site)}
      <tr>
        <th scope="row">{deploy.site}</th>
        <td>
          <Badge tone={deploy.status === 'Live' ? 'success' : 'danger'}>{deploy.status}</Badge>
        </td>
        <td class="pastel-table__num">{deploy.duration}</td>
        <td class="pastel-table__num">{deploy.size.toFixed(1)}</td>
      </tr>
    {/each}
  </tbody>
</Table>
