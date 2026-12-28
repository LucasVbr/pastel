<script module lang="ts">
  import {Badge} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Badge',
    component: Badge,
    tags: ['!autodocs'],
    argTypes: {
      tone: {control: 'select', options: [undefined, 'success', 'warning', 'danger', 'info']},
      text: {control: 'text', description: 'Content of the badge'},
    },
    args: {text: 'Draft'},
  });
</script>

<Story name="Playground">
  {#snippet template({text, ...args})}
    <Badge {...args}>{text}</Badge>
  {/snippet}
</Story>

<Story name="Tones">
  {#snippet template()}
    <div class="row">
      <Badge>Draft</Badge>
      <Badge tone="success">Published</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="danger">Failed</Badge>
      <Badge tone="info">New</Badge>
    </div>
  {/snippet}
</Story>

<style>
  .row {
    display: flex;
    gap: var(--pastel-space-2);
    flex-wrap: wrap;
  }
</style>
