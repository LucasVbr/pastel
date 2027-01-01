/** Draws each ```mermaid block with the colors of the page, and again when they change */
const diagrams = [...document.querySelectorAll<HTMLElement>('pre[data-language="mermaid"]')].map(
  (code) => {
    const source = [...code.querySelectorAll('.ec-line')]
      .map((line) => line.textContent!.replace(/\n$/, ''))
      .join('\n');
    const element = document.createElement('div');
    element.className = 'pastel-diagram';
    // Only the code goes: the first block of a page also holds the styles of all the others
    (code.closest('figure') ?? code).replaceWith(element);
    return {element, source: source || code.textContent!};
  },
);

if (diagrams.length > 0) {
  const {default: mermaid} = await import('mermaid');

  const draw = async () => {
    const probe = document.body.appendChild(document.createElement('i'));
    const color = (name: string) => {
      probe.style.color = `var(--pastel-${name})`;
      return getComputedStyle(probe).color;
    };
    const [surface, ink, accent, background] = ['surface', 'ink', 'accent', 'background'].map(
      color,
    );
    probe.remove();
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      look: 'classic',
      fontFamily: `${getComputedStyle(document.documentElement).getPropertyValue('--sl-font')}, sans-serif`,
      themeVariables: {
        darkMode: document.documentElement.dataset.theme === 'dark',
        primaryColor: surface,
        primaryTextColor: ink,
        primaryBorderColor: accent,
        lineColor: accent,
        edgeLabelBackground: background,
        textColor: ink,
      },
    });
    await document.fonts.ready;
    for (const [i, {element, source}] of diagrams.entries()) {
      try {
        element.innerHTML = (await mermaid.render(`diagram-${i}`, source)).svg;
        element.dataset.drawn = '';
      } catch (error) {
        console.error(error);
      }
    }
  };
  new MutationObserver(draw).observe(document.documentElement, {attributeFilter: ['data-theme']});
  await draw();
  // The diagrams above a title push it down: go back to the one of the address
  if (location.hash)
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

export {};
