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

<Story name="Icon">
  {#snippet template()}
    <div class="column">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <div class="row">
          {#each ['default', 'primary', 'outline'] as const as variant (variant)}
            <Button icon aria-label="Close" {variant} {size}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </Button>
          {/each}
        </div>
      {/each}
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
  .column {
    display: flex;
    flex-direction: column;
    gap: var(--pastel-space-3);
  }

  .row {
    display: flex;
    gap: var(--pastel-space-3);
    align-items: center;
    flex-wrap: wrap;
  }
</style>
