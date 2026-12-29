<script lang="ts">
  import Tab from '../src/lib/Tab.svelte';
  import TabList from '../src/lib/TabList.svelte';
  import TabPanel from '../src/lib/TabPanel.svelte';
  import Tabs from '../src/lib/Tabs.svelte';

  type Props = {value?: string; firstDisabled?: boolean; dir?: 'ltr' | 'rtl'};

  let {value = $bindable(), firstDisabled = false, dir}: Props = $props();
</script>

<div {dir}>
  <Tabs bind:value>
    <TabList label="Settings">
      <Tab value="profile" disabled={firstDisabled}>Profile</Tab>
      <Tab value="security">Security</Tab>
      <Tab value="billing" disabled>Billing</Tab>
      <Tab value="team">Team</Tab>
    </TabList>
    <TabPanel value="profile">Your name and photo.</TabPanel>
    <TabPanel value="security">Your password.</TabPanel>
    <TabPanel value="billing">Your plan.</TabPanel>
    <TabPanel value="team">Your team.</TabPanel>
  </Tabs>
</div>
<output>value={value}</output>
