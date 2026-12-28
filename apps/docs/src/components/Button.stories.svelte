<script module lang="ts">
  import {Button} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Button',
    component: Button,
    tags: ['!autodocs'],
    argTypes: {
      variant: {control: 'inline-radio', options: ['default', 'primary', 'outline']},
      size: {control: 'inline-radio', options: ['sm', 'md', 'lg']},
      href: {control: 'text'},
      disabled: {control: 'boolean'},
      text: {control: 'text', description: 'Content of the button'},
    },
    args: {variant: 'default', size: 'md', disabled: false, text: 'Save'},
  });
</script>

<Story name="Playground">
  {#snippet template({text, ...args})}
    <Button {...args}>{text}</Button>
  {/snippet}
</Story>

<Story name="Variants">
  {#snippet template()}
    <div class="row">
      <Button variant="primary">Save</Button>
      <Button variant="outline">Cancel</Button>
      <Button>More</Button>
    </div>
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template()}
    <div class="row">
      <Button variant="primary" size="sm">Small</Button>
      <Button variant="primary">Medium</Button>
      <Button variant="primary" size="lg">Large</Button>
    </div>
  {/snippet}
</Story>

<Story name="Link">
  {#snippet template()}
    <Button href="https://github.com/LucasVbr/pastel">See the code</Button>
  {/snippet}
</Story>

<Story name="Disabled">
  {#snippet template()}
    <div class="row">
      <Button variant="primary" disabled>Save</Button>
      <Button variant="outline" href="/" disabled>Disabled link</Button>
    </div>
  {/snippet}
</Story>

<style>
  .row {
    display: flex;
    gap: var(--pastel-space-3);
    align-items: center;
    flex-wrap: wrap;
  }
</style>
