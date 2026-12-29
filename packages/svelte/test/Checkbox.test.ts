import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {describe, expect, test} from 'vitest';
import Checkbox from '../src/lib/Checkbox.svelte';
import BoundCheckbox from './BoundCheckbox.svelte';

describe('Checkbox', () => {
  test('labels a checkbox in a field', () => {
    const {container} = render(Checkbox, {label: 'Accept the terms'});
    const box = screen.getByRole('checkbox', {name: 'Accept the terms'});
    expect(box.className).toBe('pastel-checkbox');
    expect(box.closest('label')?.className).toBe('pastel-check');
    expect(container.firstElementChild?.className).toBe('pastel-field');
  });

  test('binds checked', async () => {
    render(BoundCheckbox);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(screen.getByRole('status').textContent).toBe('checked=true indeterminate=false');
  });

  test('indeterminate is set as a property, not an attribute', () => {
    render(Checkbox, {label: 'All', indeterminate: true});
    const box = screen.getByRole('checkbox') as HTMLInputElement;
    expect(box.indeterminate).toBe(true);
    expect(box.hasAttribute('indeterminate')).toBe(false);
  });

  test('clicking an indeterminate box checks it and clears indeterminate', async () => {
    render(BoundCheckbox, {startIndeterminate: true});
    const box = screen.getByRole('checkbox') as HTMLInputElement;
    expect(box.indeterminate).toBe(true);
    await userEvent.click(box);
    expect(box.checked).toBe(true);
    expect(box.indeterminate).toBe(false);
    expect(screen.getByRole('status').textContent).toBe('checked=true indeterminate=false');
  });

  test('an error marks the box invalid and is linked to it', () => {
    render(Checkbox, {label: 'Accept the terms', id: 'terms', error: 'Accept the terms to go on.'});
    const box = screen.getByRole('checkbox');
    expect(box.getAttribute('aria-invalid')).toBe('true');
    expect(box.getAttribute('aria-describedby')).toBe('terms-error');
    expect(document.getElementById('terms-error')?.className).toBe('pastel-error');
  });

  test('an empty error is no error', () => {
    render(Checkbox, {label: 'News', id: 'news', hint: 'Once a month.', error: ''});
    const box = screen.getByRole('checkbox');
    expect(box.hasAttribute('aria-invalid')).toBe(false);
    expect(box.getAttribute('aria-describedby')).toBe('news-hint');
  });

  test('forwards attributes to the checkbox', () => {
    render(Checkbox, {label: 'News', name: 'news', disabled: true, class: 'mine'});
    const box = screen.getByRole('checkbox') as HTMLInputElement;
    expect(box.name).toBe('news');
    expect(box.disabled).toBe(true);
    expect(box.classList).toContain('mine');
  });
});
