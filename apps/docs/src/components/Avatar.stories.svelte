<script module lang="ts">
  import {Avatar, Button} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';
  import {picture} from './avatar-picture.ts';

  const {Story} = defineMeta({
    title: 'Components/Avatar',
    component: Avatar,
    tags: ['!autodocs'],
    argTypes: {
      src: {control: 'text', description: 'The picture; without it, the initials show'},
      alt: {control: 'text', description: 'Who this is; empty makes the avatar decorative'},
      initials: {control: 'text'},
      size: {control: 'inline-radio', options: ['sm', 'md', 'lg']},
    },
    args: {src: picture, alt: 'Lucas', initials: 'LV', size: 'md'},
  });
</script>

<Story name="Playground" />

<Story name="Image">
  {#snippet template()}
    <Avatar src={picture} alt="Lucas" initials="LV" />
  {/snippet}
</Story>

<Story name="Initials">
  {#snippet template()}
    <Avatar alt="Lucas" initials="LV" />
  {/snippet}
</Story>

<Story name="Broken image">
  {#snippet template()}
    <Avatar src="/missing.png" alt="Lucas" initials="LV" />
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template()}
    <div class="column">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <div class="row">
          <Avatar alt="Lucas" initials="LV" {size} />
          <Button variant="outline" {size}>Follow</Button>
        </div>
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Custom size">
  {#snippet template()}
    <Avatar src={picture} alt="Lucas" initials="LV" style="--pastel-avatar-size: 8rem" />
  {/snippet}
</Story>

<style>
  .column {
    display: flex;
    flex-direction: column;
    gap: var(--pastel-space-3);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--pastel-space-2);
  }
</style>
