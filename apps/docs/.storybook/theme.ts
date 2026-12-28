import {create} from 'storybook/theming';
import {colors} from '../../../packages/tokens/src/tokens.ts';

export default create({
  base: 'light',
  brandTitle: 'Pastel',
  brandUrl: 'https://github.com/LucasVbr/pastel',
  colorPrimary: colors.accent.light,
  colorSecondary: colors.accent.light,
  fontBase: "'Instrument Sans', system-ui, sans-serif",
});
