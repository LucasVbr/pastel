<script module lang="ts">
  import {Pagination} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Pagination',
    component: Pagination,
    tags: ['!autodocs'],
    argTypes: {
      page: {control: {type: 'number', min: 1}},
      count: {control: {type: 'number', min: 0}},
    },
    args: {page: 3, count: 5, href: (page: number) => `#page-${page}`},
  });
</script>

<Story name="Playground" />

<Story name="Long">
  {#snippet template()}
    <div class="stack">
      <Pagination page={1} count={20} href={(page) => `#page-${page}`} />
      <Pagination page={10} count={20} href={(page) => `#page-${page}`} />
      <Pagination page={20} count={20} href={(page) => `#page-${page}`} />
    </div>
  {/snippet}
</Story>

<style>
  .stack {
    display: grid;
    gap: var(--pastel-space-3);
  }
</style>
