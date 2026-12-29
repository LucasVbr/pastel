<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLTableAttributes} from 'svelte/elements';

  type Props = {
    /** Names the table and its region for assistive tech. */
    caption: string;
    /** Less room in the cells, for long tables. */
    compact?: boolean;
    class?: string;
    /** The `thead`, `tbody` and `tfoot`. */
    children: Snippet;
  } & Omit<HTMLTableAttributes, 'class' | 'children'>;

  let {caption, compact = false, class: className, children, ...rest}: Props = $props();

  const uid = $props.id();
</script>

<!-- The region scrolls a wide table: it takes focus so the keyboard can scroll it too. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div class="pastel-table-scroll" role="region" aria-labelledby="{uid}-caption" tabindex="0">
  <table {...rest} class={['pastel-table', compact && 'pastel-table--compact', className]}>
    <caption id="{uid}-caption">{caption}</caption>
    {@render children()}
  </table>
</div>
