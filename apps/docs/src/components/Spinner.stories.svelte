<script module lang="ts">
  import {Button, Spinner} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Spinner',
    component: Spinner,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      size: {control: 'inline-radio', options: ['sm', 'md', 'lg']},
    },
    args: {label: 'Loading', size: 'md'},
  });
</script>

<Story name="Playground" />

<Story name="Sizes">
  {#snippet template()}
    <div class="row">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
      <Button disabled><Spinner size="sm" label="" /> Saving…</Button>
    </div>
  {/snippet}
</Story>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--pastel-space-4);
    align-items: center;
  }
</style>
