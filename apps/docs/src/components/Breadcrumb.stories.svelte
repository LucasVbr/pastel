<script module lang="ts">
  import {Breadcrumb} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Breadcrumb',
    component: Breadcrumb,
    tags: ['!autodocs'],
    argTypes: {label: {control: 'text'}},
    args: {
      label: 'Breadcrumb',
      items: [{label: 'Home', href: '#'}, {label: 'Projects', href: '#'}, {label: 'Pastel'}],
    },
  });
</script>

<Story name="Playground" />

<Story name="Long">
  {#snippet template()}
    <div class="narrow">
      <Breadcrumb
        items={[
          {label: 'Home', href: '#'},
          {label: 'Projects', href: '#'},
          {label: 'Design system', href: '#'},
          {label: 'Components', href: '#'},
          {label: 'Navigation and structure', href: '#'},
          {label: 'Breadcrumb'},
        ]}
      />
    </div>
  {/snippet}
</Story>

<style>
  .narrow {
    max-width: calc(var(--pastel-space-12) * 5);
  }
</style>
