<script module lang="ts">
  import {Textarea} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Textarea',
    component: Textarea,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      size: {control: 'inline-radio', options: ['sm', 'md', 'lg']},
      disabled: {control: 'boolean'},
      value: {control: 'text'},
      hint: {control: 'text'},
      error: {control: 'text'},
      rows: {control: 'number'},
    },
    args: {
      label: 'Message',
      size: 'md',
      disabled: false,
      value: '',
      hint: 'A few lines are enough.',
    },
  });
</script>

<Story name="Playground" />

<Story name="Sizes">
  {#snippet template()}
    <div class="stack">
      <Textarea label="Small" size="sm" />
      <Textarea label="Medium" />
      <Textarea label="Large" size="lg" />
    </div>
  {/snippet}
</Story>

<Story
  name="Error"
  args={{label: 'Message', value: 'Hi', error: 'Write at least 20 characters.'}}
/>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-4);
    max-width: 24rem;
  }
</style>
