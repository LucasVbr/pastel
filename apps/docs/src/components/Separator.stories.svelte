<script module lang="ts">
  import {Separator} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Separator',
    component: Separator,
    tags: ['!autodocs'],
    argTypes: {
      orientation: {control: 'inline-radio', options: ['horizontal', 'vertical']},
      label: {control: 'text'},
    },
    args: {orientation: 'horizontal'},
  });
</script>

<Story name="Playground">
  {#snippet template(args)}
    <div class={['box', args.orientation === 'vertical' && 'row']}>
      <span>Profile</span>
      <Separator {...args} />
      <span>Security</span>
    </div>
  {/snippet}
</Story>

<Story name="Vertical">
  {#snippet template()}
    <div class="box row">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Blog</span>
      <Separator orientation="vertical" />
      <span>About</span>
    </div>
  {/snippet}
</Story>

<Story name="Label">
  {#snippet template()}
    <div class="box">
      <span>Sign in with a passkey</span>
      <Separator label="or" />
      <span>Sign in with a password</span>
    </div>
  {/snippet}
</Story>

<style>
  .box {
    max-width: calc(var(--pastel-space-12) * 6);
    color: var(--pastel-ink);
  }

  .row {
    display: flex;
    align-items: center;
  }
</style>
