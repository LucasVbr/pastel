<script lang="ts">
  import {Radio, RadioGroup} from '@lucasvbr/pastel-svelte';
</script>

<RadioGroup legend="Delivery" error="Choose where to deliver your order.">
  <Radio value="home" label="At home" />
  <Radio value="shop" label="In a shop" />
  <Radio value="locker" label="In a locker" />
</RadioGroup>
