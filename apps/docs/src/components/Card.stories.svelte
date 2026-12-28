<script module lang="ts">
  import {Card} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Card',
    component: Card,
    tags: ['!autodocs'],
    argTypes: {text: {control: 'text', description: 'Content of the card'}},
    args: {text: 'Pastel'},
  });
</script>

<Story name="Playground">
  {#snippet template({text, ...args})}
    <Card {...args}>{text}</Card>
  {/snippet}
</Story>
