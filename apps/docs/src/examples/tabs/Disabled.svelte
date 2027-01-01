<script lang="ts">
  import {Tab, TabList, TabPanel, Tabs} from '@lucasvbr/pastel-svelte';
</script>

<div class="box">
  <Tabs>
    <TabList label="Project">
      <Tab value="overview">Overview</Tab>
      <Tab value="deploys">Deploys</Tab>
      <Tab value="billing" disabled>Billing</Tab>
    </TabList>
    <TabPanel value="overview">The last deploy went out an hour ago.</TabPanel>
    <TabPanel value="deploys">Twelve deploys this week.</TabPanel>
    <TabPanel value="billing">Billing is for owners only.</TabPanel>
  </Tabs>
</div>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 10);
  }
</style>
