import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {describe, expect, test} from 'vitest';
import Field from '../src/lib/Field.svelte';
import TwoFields from './TwoFields.svelte';

describe('Field', () => {
  test('labels the input', () => {
    const {container} = render(Field, {label: 'Title'});
    const input = screen.getByLabelText('Title');
    expect(input.tagName).toBe('INPUT');
    expect(input.className).toBe('pastel-input');
    expect(container.querySelector('label')?.className).toBe('pastel-label');
  });

  test('two fields get different ids', () => {
    render(TwoFields);
    const first = screen.getByLabelText('First').id;
    const second = screen.getByLabelText('Second').id;
    expect(first).not.toBe('');
    expect(first).not.toBe(second);
  });

  test('uses the given id', () => {
    const {container} = render(Field, {label: 'Name', id: 'name'});
    expect(container.querySelector('input#name')).not.toBeNull();
    expect(container.querySelector('label[for="name"]')).not.toBeNull();
  });

  test('maps size to a class', () => {
    render(Field, {label: 'Title', size: 'lg'});
    expect(screen.getByLabelText('Title').classList).toContain('pastel-input--lg');
  });

  test('binds the value', async () => {
    render(TwoFields);
    await userEvent.type(screen.getByLabelText('First'), 'abc');
    expect(screen.getByRole('status').textContent).toBe('abc');
  });

  test('keeps Pastel classes when given a class', () => {
    render(Field, {label: 'Title', class: 'mine'});
    const {classList} = screen.getByLabelText('Title');
    expect(classList).toContain('pastel-input');
    expect(classList).toContain('mine');
  });

  test('forwards attributes to the input', () => {
    render(Field, {label: 'Title', placeholder: 'Pastel', required: true});
    const input = screen.getByLabelText('Title') as HTMLInputElement;
    expect(input.placeholder).toBe('Pastel');
    expect(input.required).toBe(true);
  });

  test('wraps label and input in pastel-field', () => {
    const {container} = render(Field, {label: 'Title'});
    expect(container.firstElementChild?.className).toBe('pastel-field');
  });

  test('shows a hint linked to the input', () => {
    render(Field, {label: 'Email', id: 'email', hint: 'Never shared.'});
    const input = screen.getByLabelText('Email');
    expect(input.getAttribute('aria-describedby')).toBe('email-hint');
    const hint = document.getElementById('email-hint');
    expect(hint?.className).toBe('pastel-hint');
    expect(hint?.textContent).toBe('Never shared.');
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });

  test('an error replaces the hint and marks the input invalid', () => {
    render(Field, {label: 'Email', id: 'email', hint: 'Never shared.', error: 'Required.'});
    const input = screen.getByLabelText('Email');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('email-error');
    expect(document.getElementById('email-error')?.className).toBe('pastel-error');
    expect(document.getElementById('email-hint')).toBeNull();
  });

  test('an empty error is no error', () => {
    render(Field, {label: 'Email', id: 'email', hint: 'Never shared.', error: ''});
    const input = screen.getByLabelText('Email');
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    expect(input.getAttribute('aria-describedby')).toBe('email-hint');
  });

  test("keeps the user's aria-describedby first", () => {
    render(Field, {
      label: 'Email',
      id: 'email',
      hint: 'Never shared.',
      'aria-describedby': 'extra',
    });
    expect(screen.getByLabelText('Email').getAttribute('aria-describedby')).toBe(
      'extra email-hint',
    );
  });

  test('clearing the error brings the hint back', async () => {
    const {rerender} = render(Field, {
      label: 'Email',
      id: 'email',
      hint: 'Never shared.',
      error: 'Required.',
    });
    await rerender({error: undefined});
    const input = screen.getByLabelText('Email');
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    expect(input.getAttribute('aria-describedby')).toBe('email-hint');
    expect(document.getElementById('email-error')).toBeNull();
  });

  test('without hint or error, no aria-describedby', () => {
    render(Field, {label: 'Title'});
    expect(screen.getByLabelText('Title').hasAttribute('aria-describedby')).toBe(false);
  });
});
