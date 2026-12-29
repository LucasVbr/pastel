<script module lang="ts">
  import {Select} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Select',
    component: Select,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      size: {control: 'inline-radio', options: ['sm', 'md', 'lg']},
      disabled: {control: 'boolean'},
      hint: {control: 'text'},
      error: {control: 'text'},
    },
    args: {label: 'Fruit', size: 'md', disabled: false, hint: 'Pick the one you like best.'},
  });
</script>

{#snippet fruits()}
  <option>Apple</option>
  <option>Pear</option>
  <option>Plum</option>
{/snippet}

<Story name="Playground">
  {#snippet template(args)}
    <div class="stack"><Select {...args}>{@render fruits()}</Select></div>
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template()}
    <div class="stack">
      <Select label="Small" size="sm">{@render fruits()}</Select>
      <Select label="Medium">{@render fruits()}</Select>
      <Select label="Large" size="lg">{@render fruits()}</Select>
    </div>
  {/snippet}
</Story>

<Story name="Error">
  {#snippet template()}
    <div class="stack">
      <Select label="Fruit" value="Plum" error="Plums are out of season: pick another fruit.">
        {@render fruits()}
      </Select>
    </div>
  {/snippet}
</Story>

<Story name="Disabled">
  {#snippet template()}
    <div class="stack">
      <Select label="Fruit" value="Pear" disabled>{@render fruits()}</Select>
    </div>
  {/snippet}
</Story>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-4);
    max-width: 20rem;
  }
</style>
