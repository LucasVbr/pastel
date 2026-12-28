<script module lang="ts">
  import {Field} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Field',
    component: Field,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      size: {control: 'inline-radio', options: ['sm', 'md', 'lg']},
      disabled: {control: 'boolean'},
      value: {control: 'text'},
    },
    args: {label: 'Project title', size: 'md', disabled: false, value: 'Pastel'},
  });
</script>

<Story name="Playground" />

<Story name="Sizes">
  {#snippet template()}
    <div class="stack">
      <div><Field label="Small" size="sm" /></div>
      <div><Field label="Medium" /></div>
      <div><Field label="Large" size="lg" /></div>
    </div>
  {/snippet}
</Story>

<Story name="Disabled" args={{label: 'Project title', value: 'Pastel', disabled: true}} />

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-4);
    max-width: 20rem;
  }
</style>
