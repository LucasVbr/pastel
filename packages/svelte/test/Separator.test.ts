import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import Separator from '../src/lib/Separator.svelte';

describe('Separator', () => {
  test('is an <hr> by default', () => {
    const {container} = render(Separator);
    const line = screen.getByRole('separator');
    expect(line.tagName).toBe('HR');
    expect(line.className).toBe('pastel-separator');
    expect(container.children).toHaveLength(1);
  });

  test('vertical says its orientation', () => {
    render(Separator, {orientation: 'vertical'});
    const line = screen.getByRole('separator');
    expect(line.tagName).toBe('DIV');
    expect(line.getAttribute('aria-orientation')).toBe('vertical');
    expect(line.classList).toContain('pastel-separator--vertical');
  });

  test('a label goes between two lines', () => {
    render(Separator, {label: 'or'});
    const line = screen.getByRole('separator');
    expect(line.tagName).toBe('DIV');
    expect(line.textContent).toBe('or');
    expect(line.classList).toContain('pastel-separator--label');
  });

  test('keeps Pastel classes and forwards attributes', () => {
    render(Separator, {class: 'mine', id: 'line'});
    const line = screen.getByRole('separator');
    expect(line.id).toBe('line');
    expect(line.classList).toContain('mine');
    expect(line.classList).toContain('pastel-separator');
  });
});
