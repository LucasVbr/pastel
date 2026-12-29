<script module lang="ts">
  import {Link} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Link',
    component: Link,
    tags: ['!autodocs'],
    argTypes: {
      text: {control: 'text', description: 'Text of the link'},
      href: {control: 'text'},
      muted: {control: 'boolean'},
      external: {control: 'boolean'},
    },
    args: {text: 'Read the guide', href: '#', muted: false, external: false},
  });
</script>

<Story name="Playground">
  {#snippet template({text, ...args})}
    <Link {...args}>{text}</Link>
  {/snippet}
</Story>

<Story name="Muted">
  {#snippet template()}
    <Link href="#" muted>Privacy</Link>
  {/snippet}
</Story>

<Story name="External">
  {#snippet template()}
    <Link href="https://svelte.dev" external>Svelte</Link>
  {/snippet}
</Story>

<Story name="In a paragraph">
  {#snippet template()}
    <p class="text">
      Pastel works with plain HTML or with Svelte. <Link href="#">Read the guide</Link> to set up the
      tokens, then pick the components you need.
    </p>
  {/snippet}
</Story>

<style>
  .text {
    max-width: calc(var(--pastel-space-12) * 10);
    margin: 0;
    color: var(--pastel-ink);
    line-height: 1.5;
  }
</style>
