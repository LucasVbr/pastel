<script lang="ts">
  import {Tab, TabList, TabPanel, Tabs} from '@lucasvbr/pastel-svelte';
</script>

<Tabs>
  <TabList label="Settings">
    <Tab value="profile">Profile</Tab>
    <Tab value="security">Security</Tab>
    <Tab value="billing" disabled>Billing</Tab>
  </TabList>
  <TabPanel value="profile">Your name and photo.</TabPanel>
  <TabPanel value="security">Your password.</TabPanel>
  <TabPanel value="billing">Your plan.</TabPanel>
</Tabs>
