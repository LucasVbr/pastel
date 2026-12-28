// The docs read the token values from their source, so they cannot drift from the package.
import {contrast, textPairs} from '../../../packages/tokens/src/contrast.ts';
import {
  borderWidths,
  colors,
  controlHeights,
  focusOffset,
  fonts,
  radii,
  spaces,
  textSizes,
} from '../../../packages/tokens/src/tokens.ts';

export type TokenRow = {name: string; variable: string; value: string};
export type ColorRow = {name: string; variable: string; light: string; dark: string};
export type ContrastRow = {
  foreground: string;
  background: string;
  light: number;
  dark: number;
  required: number;
};

/** One row per token, named like the CSS variables of `@lucasvbr/pastel-tokens`. */
export function tokenRows(prefix: string, values: Record<string, string>): TokenRow[] {
  return Object.entries(values).map(([name, value]) => ({
    name,
    variable: `--${prefix}-${name}`,
    value,
  }));
}

export const colorRows: ColorRow[] = Object.entries(colors).map(([name, {light, dark}]) => ({
  name,
  variable: `--pastel-${name}`,
  light,
  dark,
}));

export const radiusRows = tokenRows('pastel-radius', radii);
export const spaceRows = tokenRows('pastel-space', spaces);
export const fontRows = tokenRows('pastel-font', fonts);
export const textSizeRows = tokenRows('pastel-text', textSizes);
export const borderWidthRows = tokenRows('pastel-border-width', borderWidths);
export const controlHeightRows = tokenRows('pastel-control', controlHeights);
export const focusOffsetRow: TokenRow = {
  name: 'focus-offset',
  variable: '--pastel-focus-offset',
  value: focusOffset,
};

const round = (ratio: number) => Math.round(ratio * 100) / 100;

export const contrastRows: ContrastRow[] = textPairs.map(([foreground, background, required]) => ({
  foreground,
  background,
  light: round(contrast(colors[foreground].light, colors[background].light)),
  dark: round(contrast(colors[foreground].dark, colors[background].dark)),
  required,
}));
