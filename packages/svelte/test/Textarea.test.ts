import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {describe, expect, test} from 'vitest';
import Textarea from '../src/lib/Textarea.svelte';
import BoundTextarea from './BoundTextarea.svelte';

describe('Textarea', () => {
  test('labels a textarea in a field', () => {
    const {container} = render(Textarea, {label: 'Message'});
    const textarea = screen.getByLabelText('Message');
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.className).toBe('pastel-textarea');
    expect(container.firstElementChild?.className).toBe('pastel-field');
  });

  test('maps size to a class', () => {
    render(Textarea, {label: 'Message', size: 'sm'});
    expect(screen.getByLabelText('Message').classList).toContain('pastel-textarea--sm');
  });

  test('binds the value', async () => {
    render(BoundTextarea);
    await userEvent.type(screen.getByLabelText('Message'), 'hello');
    expect(screen.getByRole('status').textContent).toBe('hello');
  });

  test('shows a hint linked to the textarea', () => {
    render(Textarea, {label: 'Message', id: 'm', hint: 'Markdown works.'});
    expect(screen.getByLabelText('Message').getAttribute('aria-describedby')).toBe('m-hint');
  });

  test('an error marks the textarea invalid', () => {
    render(Textarea, {label: 'Message', id: 'm', error: 'Too short.'});
    const textarea = screen.getByLabelText('Message');
    expect(textarea.getAttribute('aria-invalid')).toBe('true');
    expect(textarea.getAttribute('aria-describedby')).toBe('m-error');
  });

  test('forwards attributes to the textarea', () => {
    render(Textarea, {label: 'Message', rows: 6, class: 'mine'});
    const textarea = screen.getByLabelText('Message') as HTMLTextAreaElement;
    expect(textarea.rows).toBe(6);
    expect(textarea.classList).toContain('mine');
  });
});
