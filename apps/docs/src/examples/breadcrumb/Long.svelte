<script lang="ts">
  import {Breadcrumb} from '@lucasvbr/pastel-svelte';
</script>

<div class="narrow">
  <Breadcrumb
    items={[
      {label: 'Home', href: '#'},
      {label: 'Projects', href: '#'},
      {label: 'Design system', href: '#'},
      {label: 'Components', href: '#'},
      {label: 'Navigation and structure', href: '#'},
      {label: 'Breadcrumb'},
    ]}
  />
</div>

<style>
  .narrow {
    max-width: calc(var(--pastel-space-12) * 5);
  }
</style>
