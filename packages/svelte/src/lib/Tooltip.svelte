<script lang="ts" module>
  /** What to spread on the element the tooltip belongs to. */
  export type TooltipTarget = {
    'aria-describedby': string;
    onpointerenter: (event: PointerEvent) => void;
    onpointerleave: () => void;
    onfocus: (event: FocusEvent) => void;
    onblur: () => void;
  };
</script>

<script lang="ts">
  import type {Snippet} from 'svelte';
  import {follow} from './position.ts';

  type Props = {
    /** A short addition to the element's name: never something the person needs. */
    text: string;
    placement?: 'top' | 'bottom';
    children: Snippet<[TooltipTarget]>;
  };

  let {text, placement = 'top', children}: Props = $props();

  const uid = $props.id();
  /** Hovering shows it only after this pause, so passing over does not flash it. */
  const delay = 300;
  let tip: HTMLElement | undefined = $state();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let unfollow: (() => void) | undefined;

  function show(anchor: Element) {
    clearTimeout(timer);
    if (!tip || !(anchor instanceof HTMLElement) || tip.matches(':popover-open')) return;
    tip.showPopover();
    unfollow = follow(tip, anchor, placement, 'center');
    document.addEventListener('keydown', onescape, true);
  }

  function hide() {
    clearTimeout(timer);
    unfollow?.();
    unfollow = undefined;
    document.removeEventListener('keydown', onescape, true);
    if (tip?.matches(':popover-open')) tip.hidePopover();
  }

  // Escape hides the tooltip only: a dialog around it stays open.
  function onescape(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    hide();
  }

  $effect(() => hide);

  const target: TooltipTarget = {
    'aria-describedby': `${uid}-tooltip`,
    onpointerenter: (event) => {
      const anchor = event.currentTarget as Element;
      clearTimeout(timer);
      timer = setTimeout(() => show(anchor), delay);
    },
    onpointerleave: hide,
    onfocus: (event) => {
      const anchor = event.currentTarget as Element;
      // Focus may come back while a menu or a dialog is still closing: show it just after.
      clearTimeout(timer);
      timer = setTimeout(() => show(anchor));
    },
    onblur: hide,
  };
</script>

{@render children(target)}
<!-- prettier-ignore -->
<div bind:this={tip} id="{uid}-tooltip" class="pastel-tooltip" role="tooltip" popover="manual">{text}</div>
