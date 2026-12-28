<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAnchorAttributes, HTMLButtonAttributes} from 'svelte/elements';
  import type {Size} from './types.ts';

  type Props = {
    variant?: 'default' | 'primary' | 'outline';
    size?: Size;
    /** Renders a link instead of a button. */
    href?: string;
    class?: string;
    children?: Snippet;
  } & Omit<HTMLButtonAttributes, 'class'> &
    Omit<HTMLAnchorAttributes, 'class' | 'type'>;

  let {
    variant = 'default',
    size = 'md',
    href,
    class: className,
    type = 'button',
    disabled,
    children,
    ...rest
  }: Props = $props();

  // A disabled link keeps no handler: nothing may happen on click.
  const inert = $derived(
    Object.fromEntries(Object.entries(rest).filter(([name]) => !name.startsWith('on'))),
  );

  const classes = $derived([
    'pastel-button',
    variant !== 'default' && `pastel-button--${variant}`,
    size !== 'md' && `pastel-button--${size}`,
    className,
  ]);
</script>

{#if href === undefined}
  <button {...rest} class={classes} {type} {disabled}>{@render children?.()}</button>
{:else if disabled}
  <!-- A link cannot be disabled: drop its href and handlers so it goes nowhere. -->
  <a {...inert} class={classes} role="link" aria-disabled="true">{@render children?.()}</a>
{:else}
  <a {...rest} class={classes} {href}>{@render children?.()}</a>
{/if}
