<script module lang="ts">
  import {Badge, Table} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Table',
    component: Table,
    tags: ['!autodocs'],
    argTypes: {caption: {control: 'text'}, compact: {control: 'boolean'}},
    args: {caption: 'Deploys this week', compact: false},
  });

  const deploys = [
    {site: 'links', status: 'Live', duration: 42, size: 1.2},
    {site: 'docs', status: 'Live', duration: 87, size: 8.4},
    {site: 'api', status: 'Failed', duration: 13, size: 0.6},
  ];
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

{#snippet rows()}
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
{/snippet}

<Story name="Playground">
  {#snippet template(args)}
    <Table {...args}>{@render rows()}</Table>
  {/snippet}
</Story>

<Story name="Compact">
  {#snippet template()}
    <Table caption="Deploys this week" compact>{@render rows()}</Table>
  {/snippet}
</Story>

<Story name="Wide">
  {#snippet template()}
    <div class="narrow">
      <Table caption="Visits per month">
        <thead>
          <tr>
            <th scope="col">Site</th>
            {#each months as month (month)}<th scope="col" class="pastel-table__num">
                {month}
              </th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each deploys as deploy, row (deploy.site)}
            <tr>
              <th scope="row">{deploy.site}</th>
              {#each months as month, index (month)}<td class="pastel-table__num">
                  {(row + 1) * 1000 + index * 137}
                </td>{/each}
            </tr>
          {/each}
        </tbody>
      </Table>
    </div>
  {/snippet}
</Story>

<style>
  .narrow {
    max-width: calc(var(--pastel-space-12) * 6);
  }
</style>
