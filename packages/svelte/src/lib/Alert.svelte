<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';
  import CloseButton from './CloseButton.svelte';

  type Props = {
    tone?: 'info' | 'success' | 'warning' | 'danger';
    title?: string;
    /** Announce it when it appears: as an alert for danger, as a status otherwise. */
    live?: boolean;
    open?: boolean;
    /** Shows a close button. */
    dismissible?: boolean;
    dismissLabel?: string;
    ondismiss?: () => void;
    icon?: Snippet;
    class?: string;
    children?: Snippet;
  } & Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'title'>;

  let {
    tone = 'info',
    title,
    live = false,
    open = $bindable(true),
    dismissible = false,
    dismissLabel = 'Dismiss',
    ondismiss,
    icon,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const role = $derived(live ? (tone === 'danger' ? 'alert' : 'status') : undefined);

  function dismiss() {
    open = false;
    ondismiss?.();
  }
</script>

{#if open}
  <div
    {...rest}
    class={['pastel-alert', tone !== 'info' && `pastel-alert--${tone}`, className]}
    {role}
  >
    {#if icon}<span class="pastel-alert__icon">{@render icon()}</span>{/if}
    <div class="pastel-alert__content">
      {#if title}<p class="pastel-alert__title">{title}</p>{/if}
      <div class="pastel-alert__body">{@render children?.()}</div>
    </div>
    {#if dismissible}<CloseButton label={dismissLabel} onclick={dismiss} />{/if}
  </div>
{/if}
