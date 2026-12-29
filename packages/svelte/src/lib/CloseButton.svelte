<script lang="ts">
  import Button from './Button.svelte';

  type Props = {label: string; onclick: () => void; class?: string};

  let {label, onclick, class: className}: Props = $props();
</script>

<!-- Internal: the × button of alerts and toasts. -->
<Button icon aria-label={label} {onclick} size="sm" class={className}>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
</Button>
