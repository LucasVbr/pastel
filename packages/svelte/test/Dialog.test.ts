import {render, screen} from '@testing-library/svelte';
import {createRawSnippet} from 'svelte';
import {describe, expect, test} from 'vitest';
import Dialog from '../src/lib/Dialog.svelte';

const html = (value: string) => createRawSnippet(() => ({render: () => value}));
const dialog = (container: HTMLElement) => container.querySelector('dialog') as HTMLDialogElement;

describe('Dialog', () => {
  test('is closed by default', () => {
    const {container} = render(Dialog, {title: 'Delete the project?', children: html('<p>x</p>')});
    expect(dialog(container).open).toBe(false);
    expect(dialog(container).className).toBe('pastel-dialog');
  });

  test('is named by its title', () => {
    const {container} = render(Dialog, {title: 'Delete the project?', children: html('<p>x</p>')});
    const title = container.querySelector('.pastel-dialog__header > h2.pastel-dialog__title');
    expect(title?.textContent).toBe('Delete the project?');
    expect(dialog(container).getAttribute('aria-labelledby')).toBe(title?.id);
  });

  test('has a close button named Close, or the given label', () => {
    const {container} = render(Dialog, {
      title: 't',
      closeLabel: 'Fermer',
      children: html('<p>x</p>'),
    });
    const close = container.querySelector('.pastel-dialog__header > button');
    expect(close?.getAttribute('aria-label')).toBe('Fermer');
  });

  test('puts the content in the body and the actions after it', () => {
    const {container} = render(Dialog, {
      title: 't',
      children: html('<p>This cannot be undone.</p>'),
      actions: html('<button type="button">Delete</button>'),
    });
    expect(container.querySelector('.pastel-dialog__body')?.textContent).toBe(
      'This cannot be undone.',
    );
    const actions = container.querySelector('.pastel-dialog__body + .pastel-dialog__actions');
    expect(actions?.textContent).toBe('Delete');
  });

  test('without actions, renders no action row', () => {
    const {container} = render(Dialog, {title: 't', children: html('<p>x</p>')});
    expect(container.querySelector('.pastel-dialog__actions')).toBeNull();
  });

  test('forwards attributes and keeps Pastel classes', () => {
    const {container} = render(Dialog, {
      title: 't',
      id: 'confirm',
      class: 'mine',
      children: html('<p>x</p>'),
    });
    expect(dialog(container).id).toBe('confirm');
    expect(dialog(container).classList).toContain('pastel-dialog');
    expect(dialog(container).classList).toContain('mine');
  });
});
