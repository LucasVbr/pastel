import {
  borderWidths,
  colors,
  controlHeights,
  focusOffset,
  fonts,
  radii,
  spaces,
  textSizes,
} from './tokens.ts';

function declarations(prefix: string, values: Record<string, string>): string {
  return Object.entries(values)
    .map(([name, value]) => `  --${prefix}-${name}: ${value};`)
    .join('\n');
}

function references(source: string, names: object): Record<string, string> {
  return Object.fromEntries(
    Object.keys(names).map((name) => [name, `var(--pastel-${source}${name})`]),
  );
}

/** Every token as a `--pastel-*` variable. */
export function pastelCss(): string {
  const themed = Object.fromEntries(
    Object.entries(colors).map(([name, {light, dark}]) => [name, `light-dark(${light}, ${dark})`]),
  );

  return `:root {
  color-scheme: light dark;

${declarations('pastel', themed)}

${declarations('pastel-radius', radii)}

${declarations('pastel-space', spaces)}

${declarations('pastel-font', fonts)}

${declarations('pastel-text', textSizes)}

${declarations('pastel-border-width', borderWidths)}
  --pastel-focus-offset: ${focusOffset};

${declarations('pastel-control', controlHeights)}
}

[data-theme='light'],
.light {
  color-scheme: light;
}

[data-theme='dark'],
.dark {
  color-scheme: dark;
}
`;
}

/** Exposes the tokens as Tailwind 4 utilities, such as `bg-surface` or `rounded-card`. */
export function tailwindCss(): string {
  return `@import './pastel.css';

@theme inline {
${declarations('color', references('', colors))}

${declarations('radius', references('radius-', radii))}

${declarations('font', references('font-', fonts))}
}
`;
}
