<script module lang="ts">
  import {Tab, TabList, TabPanel, Tabs} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Tabs',
    component: Tabs,
    tags: ['!autodocs'],
    argTypes: {
      value: {control: 'inline-radio', options: ['profile', 'security', 'notifications']},
    },
    args: {value: 'profile'},
  });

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

<Story name="Playground">
  {#snippet template(args)}
    <div class="box">
      <Tabs {...args}>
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
  {/snippet}
</Story>

<Story name="Disabled">
  {#snippet template()}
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
  {/snippet}
</Story>

<Story name="Many tabs">
  {#snippet template()}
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
  {/snippet}
</Story>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 10);
  }

  .narrow {
    max-width: calc(var(--pastel-space-12) * 6);
  }
</style>
