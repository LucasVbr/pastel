<script module lang="ts">
  import {Radio, RadioGroup} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Radio',
    component: RadioGroup,
    tags: ['!autodocs'],
    argTypes: {
      legend: {control: 'text'},
      value: {control: 'inline-radio', options: ['home', 'shop', 'locker']},
      disabled: {control: 'boolean'},
      hint: {control: 'text'},
      error: {control: 'text'},
    },
    args: {legend: 'Delivery', value: 'home', disabled: false, hint: 'Free either way.'},
  });
</script>

{#snippet options()}
  <Radio value="home" label="At home" />
  <Radio value="shop" label="In a shop" />
  <Radio value="locker" label="In a locker" />
{/snippet}

<Story name="Playground">
  {#snippet template(args)}
    <RadioGroup {...args}>{@render options()}</RadioGroup>
  {/snippet}
</Story>

<Story name="Disabled">
  {#snippet template()}
    <RadioGroup legend="Delivery" value="shop" disabled>{@render options()}</RadioGroup>
  {/snippet}
</Story>

<Story name="Error">
  {#snippet template()}
    <RadioGroup legend="Delivery" error="Choose where to deliver your order.">
      {@render options()}
    </RadioGroup>
  {/snippet}
</Story>
