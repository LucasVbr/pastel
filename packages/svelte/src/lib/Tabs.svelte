<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';
  import {untrack} from 'svelte';
  import {setTabs, type TabEntry} from './tabs-context.ts';

  type Props = {
    /** The chosen tab. Without one, the first tab that can be chosen is. */
    value?: string;
    class?: string;
    children: Snippet;
  } & Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'>;

  let {value = $bindable(), class: className, children, ...rest}: Props = $props();

  const uid = $props.id();
  /** Ids may only hold some characters: a value like "My team" becomes "My-team". */
  const safe = (text: string) => text.replace(/[^\w-]/g, '-');

  /** The tabs in the order they started. */
  let entries = $state.raw<TabEntry[]>([]);

  // A value that names no tab, or a disabled one, would leave no tab to reach:
  // the first tab that can be chosen is chosen instead.
  const chosen = $derived.by(() => {
    const open = entries.filter((entry) => !entry.disabled);
    return open.some((entry) => entry.value === value) ? value : open[0]?.value;
  });

  // Keep the bound value in step with the tab shown.
  $effect(() => {
    if (chosen !== undefined && chosen !== untrack(() => value)) value = chosen;
  });

  setTabs({
    get value() {
      return chosen;
    },
    select(next) {
      value = next;
    },
    register(entry) {
      entries = [...untrack(() => entries), entry];
      // Server-side and before the first effect, the bound value is set right away.
      if (value === undefined && !entry.disabled) value = entry.value;
      return () => {
        entries = untrack(() => entries).filter((other) => other !== entry);
      };
    },
    id: (kind, of) => `${uid}-${kind}-${safe(of)}`,
  });
</script>

<div {...rest} class={['pastel-tabs', className]}>{@render children()}</div>
