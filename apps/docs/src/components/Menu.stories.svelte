<script module lang="ts">
  import {Menu, MenuItem, MenuSeparator} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Menu',
    component: Menu,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      variant: {control: 'inline-radio', options: ['default', 'primary', 'outline']},
      size: {control: 'inline-radio', options: ['sm', 'md', 'lg']},
    },
    args: {label: 'Actions', variant: 'outline', size: 'md'},
  });
</script>

<Story name="Playground">
  {#snippet template(args)}
    <Menu {...args}>
      <MenuItem>Rename</MenuItem>
      <MenuItem>Duplicate</MenuItem>
      <MenuItem disabled>Move</MenuItem>
    </Menu>
  {/snippet}
</Story>

<Story name="Icon">
  {#snippet template()}
    <Menu label="More actions" icon>
      {#snippet trigger()}
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle
            cx="19"
            cy="12"
            r="2"
          />
        </svg>
      {/snippet}
      <MenuItem>Share</MenuItem>
      <MenuItem>Download</MenuItem>
    </Menu>
  {/snippet}
</Story>

<Story name="Danger">
  {#snippet template()}
    <Menu label="Project" variant="outline">
      <MenuItem>Rename</MenuItem>
      <MenuItem>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem tone="danger">Delete</MenuItem>
    </Menu>
  {/snippet}
</Story>
