<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAttributes} from 'svelte/elements';
  import {setTabs} from './tabs-context.ts';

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

  setTabs({
    get value() {
      return value;
    },
    select(next) {
      value = next;
    },
    register(next, disabled) {
      if (value === undefined && !disabled) value = next;
    },
    id: (kind, of) => `${uid}-${kind}-${safe(of)}`,
  });
</script>

<div {...rest} class={['pastel-tabs', className]}>{@render children()}</div>
