<script module lang="ts">
  import {Button, Dialog, Toaster, dismissToast, toast} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Toast',
    component: Toaster,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      dismissLabel: {control: 'text'},
    },
    args: {label: 'Notifications', dismissLabel: 'Dismiss'},
  });
</script>

<script lang="ts">
  let open = $state(false);
</script>

<Story name="Playground">
  {#snippet template(args)}
    <div class="row">
      <Button onclick={() => toast('A new version is out.')}>Info</Button>
      <Button onclick={() => toast.success('Invitation sent.')}>Success</Button>
      <Button onclick={() => toast.warning('Your session ends in 5 minutes.')}>Warning</Button>
      <Button
        onclick={() =>
          toast.danger('Your card has expired: update it.', {title: 'Payment declined'})}
      >
        Danger
      </Button>
      <Button variant="outline" onclick={() => dismissToast()}>Close all</Button>
      <Button variant="outline" onclick={() => (open = true)}>Open a dialog</Button>
    </div>
    <Dialog title="Over a dialog" bind:open>
      <p>Toasts sent now show here, where they can be read and closed.</p>
      {#snippet actions()}
        <Button variant="primary" onclick={() => toast.success('Saved from the dialog.')}>
          Send a toast
        </Button>
      {/snippet}
    </Dialog>
    <Toaster {...args} />
  {/snippet}
</Story>

<style>
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: var(--pastel-space-2);
  }
</style>
