<script module lang="ts">
  import {Progress} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Progress',
    component: Progress,
    tags: ['!autodocs'],
    argTypes: {
      label: {control: 'text'},
      value: {control: {type: 'range', min: 0, max: 100}},
      max: {control: 'number'},
      hint: {control: 'text'},
    },
    args: {label: 'Upload', value: 40, max: 100, hint: '2 of 5 files.'},
  });
</script>

<Story name="Playground" />

<Story
  name="Indeterminate"
  args={{label: 'Preparing the export', value: undefined, hint: undefined}}
/>
