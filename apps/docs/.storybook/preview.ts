import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@lucasvbr/pastel-tokens';
import '@lucasvbr/pastel-css';
import './preview.css';
import type {Preview} from '@storybook/svelte-vite';
import {addons} from 'storybook/preview-api';
import {applyTheme, type ThemeChoice} from '../src/theme.ts';

// Docs pages run no decorator: follow the toolbar through the channel instead.
const follow = ({globals}: {globals: {theme?: ThemeChoice}}) =>
  applyTheme(document.documentElement, globals.theme ?? 'system');
const channel = addons.getChannel();
channel.on('setGlobals', follow);
channel.on('globalsUpdated', follow);

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Pastel theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: [
          {value: 'system', title: 'System'},
          {value: 'light', title: 'Light'},
          {value: 'dark', title: 'Dark'},
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {theme: 'system'},
  parameters: {layout: 'padded'},
};

export default preview;
