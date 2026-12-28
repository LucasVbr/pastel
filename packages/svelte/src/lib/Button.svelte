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
  <!-- A link cannot be disabled: drop its href so it goes nowhere. -->
  <a {...rest} class={classes} aria-disabled="true">{@render children?.()}</a>
{:else}
  <a {...rest} class={classes} {href}>{@render children?.()}</a>
{/if}
