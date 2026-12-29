<script lang="ts">
  import Tab from '../src/lib/Tab.svelte';
  import TabList from '../src/lib/TabList.svelte';
  import TabPanel from '../src/lib/TabPanel.svelte';
  import Tabs from '../src/lib/Tabs.svelte';

  type Props = {
    value?: string;
    securityDisabled?: boolean;
    showSecurity?: boolean;
    onclick?: () => void;
    onkeydown?: () => void;
  };

  let {
    value = $bindable(),
    securityDisabled = false,
    showSecurity = true,
    onclick,
    onkeydown,
  }: Props = $props();
</script>

<Tabs bind:value>
  <TabList label="Settings" {onkeydown}>
    <Tab value="billing" disabled>Billing</Tab>
    <Tab value="profile" {onclick}>Profile</Tab>
    {#if showSecurity}<Tab value="security" disabled={securityDisabled}>Security</Tab>{/if}
  </TabList>
  <TabPanel value="billing">Your plan.</TabPanel>
  <TabPanel value="profile">Your name and photo.</TabPanel>
  <TabPanel value="security">Your password.</TabPanel>
</Tabs>
<output>value={value}</output>
