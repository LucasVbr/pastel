<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLDialogAttributes} from 'svelte/elements';
  import CloseButton from './CloseButton.svelte';

  type Props = {
    open?: boolean;
    /** Names the dialog. */
    title: string;
    /** Names the × button. */
    closeLabel?: string;
    /** A click on the page behind closes it too. */
    dismissible?: boolean;
    /** Called when the person or the browser closes it, not when you set open to false. */
    onclose?: () => void;
    /** Buttons under the content. */
    actions?: Snippet;
    class?: string;
    children?: Snippet;
  } & Omit<HTMLDialogAttributes, 'class' | 'open' | 'title' | 'onclose'>;

  const uid = $props.id();

  let {
    open = $bindable(false),
    title,
    closeLabel = 'Close',
    dismissible = false,
    onclose,
    actions,
    class: className,
    children,
    ...rest
  }: Props = $props();

  let dialog: HTMLDialogElement | undefined = $state();
  /** The app closed it: its close event is not the person's. */
  let closedByApp = false;

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) {
      closedByApp = true;
      dialog.close();
    }
  });

  function onclosed() {
    open = false;
    if (closedByApp) closedByApp = false;
    else onclose?.();
  }

  function onclick(event: MouseEvent) {
    if (!dismissible || !dialog || event.target !== dialog) return;
    // A click on the backdrop lands on the dialog itself, outside its box.
    const box = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) dialog.close();
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
  {...rest}
  bind:this={dialog}
  class={['pastel-dialog', className]}
  aria-labelledby="{uid}-title"
  onclose={onclosed}
  {onclick}
>
  <div class="pastel-dialog__header">
    <h2 class="pastel-dialog__title" id="{uid}-title">{title}</h2>
    <CloseButton label={closeLabel} onclick={() => dialog?.close()} />
  </div>
  <div class="pastel-dialog__body">{@render children?.()}</div>
  {#if actions}<div class="pastel-dialog__actions">{@render actions()}</div>{/if}
</dialog>
