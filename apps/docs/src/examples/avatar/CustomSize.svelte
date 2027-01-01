<script lang="ts">
  import {Avatar} from '@lucasvbr/pastel-svelte';

  // A picture inline, so the example loads nothing from elsewhere
  const picture =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
        '<rect width="64" height="64" fill="#9EC1DC"/>' +
        '<circle cx="32" cy="25" r="11" fill="#F4F6F8"/>' +
        '<path d="M10 64c1-13 11-21 22-21s21 8 22 21z" fill="#F4F6F8"/>' +
        '</svg>',
    );
</script>

<Avatar src={picture} alt="Lucas" initials="LV" style="--pastel-avatar-size: 8rem" />
