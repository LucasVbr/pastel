<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';
  import Button from './Button.svelte';
  import {setMenu} from './menu-context.ts';
  import {follow} from './position.ts';
  import type {Size} from './types.ts';

  type Props = {
    /** The button's text, or its name when it only shows an icon. */
    label: string;
    /** The button shows only the `trigger` snippet, an icon. */
    icon?: boolean;
    variant?: 'default' | 'primary' | 'outline';
    size?: Size;
    /** The icon of an icon button. */
    trigger?: Snippet;
    class?: string;
    children: Snippet;
  } & Omit<HTMLAttributes<HTMLElement>, 'class' | 'children' | 'id' | 'popover'>;

  let {
    label,
    icon = false,
    variant,
    size,
    trigger,
    class: className,
    children,
    onkeydown: ownkeydown,
    ...rest
  }: Props = $props();

  const uid = $props.id();
  let menu: HTMLElement | undefined = $state();
  let expanded = $state(false);
  /** Which item gets focus when it opens. */
  let start: 'first' | 'last' = 'first';
  let unfollow: (() => void) | undefined;

  const button = () => document.getElementById(`${uid}-button`);
  const items = () =>
    [...(menu?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])].filter(
      (item) => !item.disabled,
    );

  function close() {
    menu?.hidePopover();
    button()?.focus();
  }

  setMenu({close});

  function ontoggle(event: ToggleEvent) {
    expanded = event.newState === 'open';
    unfollow?.();
    unfollow = undefined;
    const anchor = button();
    if (!expanded || !menu || !anchor) return;
    unfollow = follow(menu, anchor, 'bottom', 'start');
    const list = items();
    (start === 'last' ? list.at(-1) : list[0])?.focus();
    start = 'first';
  }

  $effect(() => () => unfollow?.());

  function onbuttonkeydown(event: KeyboardEvent & {currentTarget: EventTarget & HTMLElement}) {
    ownkeydown?.(event);
    if (event.defaultPrevented) return;
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    start = event.key === 'ArrowUp' ? 'last' : 'first';
    menu?.showPopover();
  }

  function onkeydown(event: KeyboardEvent) {
    const list = items();
    const index = list.indexOf(document.activeElement as HTMLButtonElement);
    const go = (next: number) => {
      event.preventDefault();
      list[(next + list.length) % list.length]?.focus();
    };
    if (event.key === 'ArrowDown') go(index + 1);
    else if (event.key === 'ArrowUp') go(index < 0 ? -1 : index - 1);
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(-1);
    else if (event.key === 'Tab') menu?.hidePopover();
  }
</script>

{#if icon}
  <Button
    {...rest}
    id="{uid}-button"
    icon
    aria-label={label}
    {variant}
    {size}
    class={className}
    popovertarget="{uid}-menu"
    aria-haspopup="menu"
    aria-expanded={expanded}
    aria-controls="{uid}-menu"
    onkeydown={onbuttonkeydown}
  >
    {@render trigger?.()}
  </Button>
{:else}
  <Button
    {...rest}
    id="{uid}-button"
    {variant}
    {size}
    class={className}
    popovertarget="{uid}-menu"
    aria-haspopup="menu"
    aria-expanded={expanded}
    aria-controls="{uid}-menu"
    onkeydown={onbuttonkeydown}
  >
    {label}
  </Button>
{/if}
<div
  bind:this={menu}
  id="{uid}-menu"
  class="pastel-menu"
  popover="auto"
  role="menu"
  tabindex="-1"
  aria-labelledby="{uid}-button"
  {ontoggle}
  {onkeydown}
>
  {@render children()}
</div>
