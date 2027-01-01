<script lang="ts">
  import {Tab, TabList, TabPanel, Tabs} from '@lucasvbr/pastel-svelte';
</script>

<div class="box">
  <Tabs value="profile">
    <TabList label="Settings">
      <Tab value="profile">Profile</Tab>
      <Tab value="security">Security</Tab>
      <Tab value="notifications">Notifications</Tab>
    </TabList>
    <TabPanel value="profile">Your name, your photo and how others see you.</TabPanel>
    <TabPanel value="security">Your password and the devices signed in.</TabPanel>
    <TabPanel value="notifications">What we email you about, and how often.</TabPanel>
  </Tabs>
</div>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 10);
  }
</style>
