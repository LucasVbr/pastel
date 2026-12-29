<script lang="ts">
  import type {Snippet} from 'svelte';
  import type {HTMLAnchorAttributes} from 'svelte/elements';

  type Props = {
    href: string;
    /** In the text color, for lists of links, breadcrumbs and footers. */
    muted?: boolean;
    /** Opens in a new tab, with an arrow and a hint for assistive tech. */
    external?: boolean;
    /** The hint read after the text of an external link. */
    externalLabel?: string;
    class?: string;
    children: Snippet;
  } & Omit<HTMLAnchorAttributes, 'class' | 'href' | 'children'>;

  let {
    href,
    muted = false,
    external = false,
    externalLabel = '(opens in a new tab)',
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<a
  {...rest}
  {href}
  class={['pastel-link', muted && 'pastel-link--muted', className]}
  target={external ? '_blank' : rest.target}
  rel={external
    ? [
        ...new Set([...(rest.rel ?? '').split(/\s+/).filter(Boolean), 'noopener', 'noreferrer']),
      ].join(' ')
    : rest.rel}
>
  {@render children()}{#if external}&nbsp;<svg
      class="pastel-link__external"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3h7v7M13 3 4 12" />
    </svg><span class="pastel-link__hint">{externalLabel}</span>{/if}
</a>
