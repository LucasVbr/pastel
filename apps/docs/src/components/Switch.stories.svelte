<script module lang="ts">
  import {Switch} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Switch',
    component: Switch,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      checked: {control: 'boolean'},
      disabled: {control: 'boolean'},
      hint: {control: 'text'},
      error: {control: 'text'},
    },
    args: {label: 'Dark mode', checked: false, disabled: false, hint: 'Follows you on every page.'},
  });
</script>

<Story name="Playground" />

<Story name="States">
  {#snippet template()}
    <div class="stack">
      <Switch label="Off" />
      <Switch label="On" checked />
      <Switch label="Disabled" disabled />
      <Switch label="Disabled and on" disabled checked />
    </div>
  {/snippet}
</Story>

<Story
  name="Error"
  args={{
    label: 'Nightly backups',
    hint: undefined,
    error: 'Backups need a paid plan: upgrade or turn them off.',
  }}
/>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
  }
</style>
