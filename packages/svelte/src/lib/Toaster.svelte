<script lang="ts">
  import {flushSync} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';
  import CloseButton from './CloseButton.svelte';
  import {dismissToast, modals, pageToaster, toasts, type Toast} from './toast.svelte.ts';

  type Props = {
    /** Names the region for assistive tech. */
    label?: string;
    /** Names each close button. */
    dismissLabel?: string;
    class?: string;
    /** Internal: the Dialog that renders this toaster, which then shows the toasts while it is on top. */
    host?: number;
  } & Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'>;

  let {
    label: ownLabel = 'Notifications',
    dismissLabel: ownDismissLabel = 'Dismiss',
    class: className,
    host,
    ...rest
  }: Props = $props();

  // The page's toaster lends its names to the toasters of dialogs.
  $effect(() => {
    if (host !== undefined) return;
    pageToaster.current = {label: ownLabel, dismissLabel: ownDismissLabel};
    return () => (pageToaster.current = undefined);
  });

  const label = $derived(host === undefined ? ownLabel : (pageToaster.current?.label ?? ownLabel));
  const dismissLabel = $derived(
    host === undefined ? ownDismissLabel : (pageToaster.current?.dismissLabel ?? ownDismissLabel),
  );
  /** Shows the toasts: the page's when no dialog is open, else the top dialog's. */
  const active = $derived(host === undefined ? modals.top === undefined : modals.top === host);

  let section: HTMLElement | undefined = $state();
  let hovered = $state(false);
  let focused = $state(false);
  /** Where focus was before it came into the toaster. */
  let before: HTMLElement | null = null;

  const shown = $derived(active ? toasts.list : []);
  const polite = $derived(shown.filter((item) => item.tone !== 'danger'));
  const urgent = $derived(shown.filter((item) => item.tone === 'danger'));

  type Timer = {remaining: number; started: number; handle?: ReturnType<typeof setTimeout>};
  // Bookkeeping for the effect below, not state: a reactive map would re-run it.
  // eslint-disable-next-line svelte/prefer-svelte-reactivity
  const timers = new Map<string, Timer>();

  // Each toast with a finite duration has a timer, stopped while the pointer or
  // focus is in the toaster and started again for the time it had left.
  $effect(() => {
    const ids = new Set(toasts.list.map((item) => item.id));
    const paused = !active || hovered || (focused && !!section?.contains(document.activeElement));
    for (const [id, timer] of timers) {
      if (ids.has(id)) continue;
      clearTimeout(timer.handle);
      timers.delete(id);
    }
    for (const item of toasts.list) {
      if (!timers.has(item.id) && Number.isFinite(item.duration)) {
        timers.set(item.id, {remaining: item.duration, started: 0});
      }
    }
    for (const [id, timer] of timers) {
      if (paused && timer.handle !== undefined) {
        clearTimeout(timer.handle);
        timer.handle = undefined;
        timer.remaining -= Date.now() - timer.started;
      } else if (!paused && timer.handle === undefined) {
        timer.started = Date.now();
        timer.handle = setTimeout(() => dismissToast(id), timer.remaining);
      }
    }
  });

  // A toast removed under the pointer gets no pointerout. The toaster lets the
  // pointer through, so the next move lands on the page: watch it from there.
  $effect(() => {
    if (!hovered) return;
    const follow = (event: PointerEvent) => {
      hovered = event.target instanceof Node && !!section?.contains(event.target);
    };
    document.addEventListener('pointerover', follow);
    return () => document.removeEventListener('pointerover', follow);
  });

  $effect(() => () => {
    for (const timer of timers.values()) clearTimeout(timer.handle);
    timers.clear();
  });

  function close(id: string) {
    const order = [...polite, ...urgent].map((item) => item.id);
    const index = order.indexOf(id);
    const neighbor = order[index + 1] ?? order[index - 1];
    const hadFocus = !!section?.contains(document.activeElement);
    dismissToast(id);
    flushSync();
    if (!hadFocus) return;
    const next =
      neighbor && section?.querySelector<HTMLElement>(`[data-toast="${neighbor}"] button`);
    if (next) next.focus();
    else if (before?.isConnected) before.focus();
    focused = !!section?.contains(document.activeElement);
  }

  function onfocusin(event: FocusEvent) {
    const from = event.relatedTarget;
    if (!focused && from instanceof HTMLElement && !section?.contains(from)) before = from;
    focused = true;
  }

  function onfocusout(event: FocusEvent) {
    const to = event.relatedTarget;
    focused = to instanceof Node && !!section?.contains(to);
  }

  // The toaster lets the pointer through to the page: follow it over the toasts.
  function onpointerout(event: PointerEvent) {
    const to = event.relatedTarget;
    hovered = to instanceof Node && !!section?.contains(to);
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !(event.target instanceof Element)) return;
    const id = event.target.closest<HTMLElement>('[data-toast]')?.dataset.toast;
    if (!id) return;
    // Escape closes the toast only: a dialog around it stays open.
    event.preventDefault();
    event.stopPropagation();
    close(id);
  }
</script>

{#snippet one(item: Toast)}
  <div
    class={['pastel-alert', item.tone !== 'info' && `pastel-alert--${item.tone}`, 'pastel-toast']}
    data-toast={item.id}
  >
    <div class="pastel-alert__content">
      {#if item.title}<p class="pastel-alert__title">{item.title}</p>{/if}
      <div class="pastel-alert__body">{item.message}</div>
    </div>
    <CloseButton label={dismissLabel} onclick={() => close(item.id)} />
  </div>
{/snippet}

<!-- The two regions are there from the start: one added with its message is not read. -->
<section
  {...rest}
  bind:this={section}
  class={['pastel-toaster', className]}
  aria-label={label}
  onpointerover={() => (hovered = true)}
  {onpointerout}
  {onfocusin}
  {onfocusout}
  {onkeydown}
>
  <div class="pastel-toaster__list" role="status">
    {#each polite as item (item.id)}{@render one(item)}{/each}
  </div>
  <div class="pastel-toaster__list" role="alert">
    {#each urgent as item (item.id)}{@render one(item)}{/each}
  </div>
</section>
