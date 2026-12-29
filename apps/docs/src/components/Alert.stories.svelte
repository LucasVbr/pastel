<script module lang="ts">
  import {Alert, Button} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Alert',
    component: Alert,
    tags: ['!autodocs'],
    argTypes: {
      tone: {control: 'select', options: ['info', 'success', 'warning', 'danger']},
      title: {control: 'text'},
      live: {control: 'boolean'},
      dismissible: {control: 'boolean'},
    },
    args: {tone: 'info', title: 'New version', live: false, dismissible: false},
  });
</script>

<script lang="ts">
  let open = $state(true);
</script>

<Story name="Playground">
  {#snippet template(args)}
    <Alert {...args}>Pastel 0.4 adds form controls.</Alert>
  {/snippet}
</Story>

<Story name="Tones">
  {#snippet template()}
    <div class="stack">
      <Alert title="New version">Pastel 0.4 adds form controls.</Alert>
      <Alert tone="success">Your changes are saved.</Alert>
      <Alert tone="warning">Your session ends in 5 minutes.</Alert>
      <Alert tone="danger" title="Payment declined">Your card has expired: update it.</Alert>
    </div>
  {/snippet}
</Story>

<Story name="Dismissible">
  {#snippet template()}
    <div class="stack">
      <Alert tone="success" dismissible bind:open>Invitation sent.</Alert>
      {#if !open}<Button onclick={() => (open = true)}>Show it again</Button>{/if}
    </div>
  {/snippet}
</Story>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
    justify-items: start;
  }

  .stack > :global(.pastel-alert) {
    justify-self: stretch;
  }
</style>
