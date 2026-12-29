<script module lang="ts">
  import {Checkbox} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Checkbox',
    component: Checkbox,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      checked: {control: 'boolean'},
      indeterminate: {control: 'boolean'},
      disabled: {control: 'boolean'},
      hint: {control: 'text'},
      error: {control: 'text'},
    },
    args: {
      label: 'Send me the newsletter',
      checked: false,
      indeterminate: false,
      disabled: false,
      hint: 'Once a month, no more.',
    },
  });
</script>

<Story name="Playground" />

<Story name="States">
  {#snippet template()}
    <div class="stack">
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" checked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and checked" disabled checked />
    </div>
  {/snippet}
</Story>

<Story
  name="Error"
  args={{label: 'I accept the terms', hint: undefined, error: 'Accept the terms to go on.'}}
/>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
  }
</style>
