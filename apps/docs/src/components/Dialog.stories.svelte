<script module lang="ts">
  import {Button, Dialog, Field} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Dialog',
    component: Dialog,
    tags: ['!autodocs'],
    argTypes: {
      title: {control: 'text'},
      dismissible: {control: 'boolean'},
      closeLabel: {control: 'text'},
    },
    args: {title: 'What is new', dismissible: false, closeLabel: 'Close'},
  });
</script>

<script lang="ts">
  let playground = $state(false);
  let confirm = $state(false);
  let form = $state(false);
</script>

<Story name="Playground">
  {#snippet template(args)}
    <Button onclick={() => (playground = true)}>Open</Button>
    <Dialog {...args} bind:open={playground}>
      <p>Pastel 0.6 adds dialogs, menus and tooltips.</p>
    </Dialog>
  {/snippet}
</Story>

<Story name="Confirm">
  {#snippet template()}
    <Button onclick={() => (confirm = true)}>Delete the project</Button>
    <Dialog title="Delete the project?" bind:open={confirm}>
      <p>Its pages and files are deleted for good.</p>
      {#snippet actions()}
        <Button onclick={() => (confirm = false)}>Cancel</Button>
        <Button variant="primary" onclick={() => (confirm = false)}>Delete</Button>
      {/snippet}
    </Dialog>
  {/snippet}
</Story>

<Story name="Form">
  {#snippet template()}
    <Button onclick={() => (form = true)}>Rename</Button>
    <Dialog title="Rename the project" bind:open={form}>
      <form id="rename" method="dialog" class="form">
        <Field label="Name" value="Pastel" />
      </form>
      {#snippet actions()}
        <Button onclick={() => (form = false)}>Cancel</Button>
        <button class="pastel-button pastel-button--primary" form="rename">Save</button>
      {/snippet}
    </Dialog>
  {/snippet}
</Story>
