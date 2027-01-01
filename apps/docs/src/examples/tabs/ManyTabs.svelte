<script lang="ts">
  import {Tab, TabList, TabPanel, Tabs} from '@lucasvbr/pastel-svelte';

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
</script>

<div class="narrow">
  <Tabs>
    <TabList label="Months">
      {#each months as month (month)}<Tab value={month}>{month}</Tab>{/each}
    </TabList>
    {#each months as month (month)}<TabPanel value={month}>
        The report for {month}.
      </TabPanel>{/each}
  </Tabs>
</div>

<style>
  .narrow {
    max-width: calc(var(--pastel-space-12) * 6);
  }
</style>
