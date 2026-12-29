<script module lang="ts">
  import {Avatar, Badge, Button, List, ListItem} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/List',
    component: ListItem,
    tags: ['!autodocs'],
    argTypes: {
      title: {control: 'text'},
      description: {control: 'text'},
      href: {control: 'text'},
    },
    args: {title: 'Ada Lovelace', description: 'ada@example.com'},
  });
</script>

<Story name="Playground">
  {#snippet template(args)}
    <div class="box">
      <List>
        <ListItem {...args} />
        <ListItem title="Grace Hopper" description="grace@example.com" />
      </List>
    </div>
  {/snippet}
</Story>

<Story name="Settings">
  {#snippet template()}
    <div class="box">
      <List aria-label="Security">
        <ListItem title="Password" description="Changed three months ago">
          {#snippet end()}<Button size="sm" variant="outline">Change password</Button>{/snippet}
        </ListItem>
        <ListItem title="Passkeys" description="None yet">
          {#snippet end()}<Button size="sm" variant="outline">Add a passkey</Button>{/snippet}
        </ListItem>
      </List>
    </div>
  {/snippet}
</Story>

<Story name="Links">
  {#snippet template()}
    <div class="box">
      <List aria-label="Team">
        {#each [{name: 'Ada Lovelace', initials: 'AL', role: 'Owner'}, {name: 'Grace Hopper', initials: 'GH', role: 'Editor'}] as person (person.name)}
          <ListItem title={person.name} description={person.role} href="#">
            {#snippet start()}<Avatar alt="" initials={person.initials} size="sm" />{/snippet}
            {#snippet end()}
              {#if person.role === 'Owner'}<Badge tone="success">Owner</Badge>{/if}
              <svg
                class="chevron"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <path d="m6 3 5 5-5 5" />
              </svg>
            {/snippet}
          </ListItem>
        {/each}
      </List>
    </div>
  {/snippet}
</Story>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 8);
  }

  .chevron {
    width: var(--pastel-text-base);
    height: var(--pastel-text-base);
    color: var(--pastel-ink-muted);
  }
</style>
