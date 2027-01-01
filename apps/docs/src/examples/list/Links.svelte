<script lang="ts">
  import {Avatar, Badge, List, ListItem} from '@lucasvbr/pastel-svelte';
</script>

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
