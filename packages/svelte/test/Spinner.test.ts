import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import Spinner from '../src/lib/Spinner.svelte';

describe('Spinner', () => {
  test('is a status named Loading', () => {
    render(Spinner);
    const spinner = screen.getByRole('status', {name: 'Loading'});
    expect(spinner.className).toBe('pastel-spinner');
  });

  test('takes another name', () => {
    render(Spinner, {label: 'Envoi en cours'});
    expect(screen.getByRole('status', {name: 'Envoi en cours'})).toBeTruthy();
  });

  test('maps the size to a class, md being the default', () => {
    const {container} = render(Spinner, {size: 'lg'});
    expect(container.firstElementChild?.classList).toContain('pastel-spinner--lg');
    const md = render(Spinner, {size: 'md'});
    expect(md.container.firstElementChild?.className).toBe('pastel-spinner');
  });

  test('an empty label makes it decorative', () => {
    const {container} = render(Spinner, {label: ''});
    const spinner = container.firstElementChild as HTMLElement;
    expect(spinner.getAttribute('aria-hidden')).toBe('true');
    expect(spinner.hasAttribute('role')).toBe(false);
    expect(spinner.hasAttribute('aria-label')).toBe(false);
  });

  test('forwards attributes and keeps Pastel classes', () => {
    const {container} = render(Spinner, {id: 'wait', class: 'mine'});
    const spinner = container.firstElementChild as HTMLElement;
    expect(spinner.id).toBe('wait');
    expect(spinner.classList).toContain('pastel-spinner');
    expect(spinner.classList).toContain('mine');
  });
});
