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
});
