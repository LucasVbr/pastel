<script lang="ts">
  import Radio from '../src/lib/Radio.svelte';
  import RadioGroup from '../src/lib/RadioGroup.svelte';
</script>

<RadioGroup legend="Drink">
  <Radio value="coffee" label="Coffee" />
  <Radio value="tea" label="Tea" />
</RadioGroup>
<RadioGroup legend="Size">
  <Radio value="small" label="Small" />
  <Radio value="large" label="Large" />
</RadioGroup>
