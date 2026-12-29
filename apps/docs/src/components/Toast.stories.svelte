<script module lang="ts">
  import {Button, Toaster, dismissToast, toast} from '@lucasvbr/pastel-svelte';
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
    </div>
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
