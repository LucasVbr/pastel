<script module lang="ts">
  import {Button, Tooltip} from '@lucasvbr/pastel-svelte';
  import {defineMeta} from '@storybook/svelte-vite';

  const {Story} = defineMeta({
    title: 'Components/Tooltip',
    component: Tooltip,
    tags: ['!autodocs'],
    argTypes: {
      text: {control: 'text'},
      placement: {control: 'inline-radio', options: ['top', 'bottom']},
    },
    args: {text: 'Copy the link', placement: 'top'},
  });
</script>

<Story name="Playground">
  {#snippet template(args)}
    <div class="room">
      <Tooltip {...args}>
        {#snippet children(target)}
          <Button icon aria-label="Copy" {...target}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="11" height="11" rx="2" /><path
                d="M5 15V5a2 2 0 0 1 2-2h10"
              />
            </svg>
          </Button>
        {/snippet}
      </Tooltip>
    </div>
  {/snippet}
</Story>

<style>
  .room {
    padding: var(--pastel-space-12) var(--pastel-space-12) var(--pastel-space-4);
  }
</style>
