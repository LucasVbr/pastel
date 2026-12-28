import {render, screen} from '@testing-library/svelte';
import {createRawSnippet} from 'svelte';
import {describe, expect, test} from 'vitest';
import Card from '../src/lib/Card.svelte';

const text = (value: string) => createRawSnippet(() => ({render: () => `<span>${value}</span>`}));

describe('Card', () => {
  test('wraps its content', () => {
    render(Card, {children: text('Pastel')});
    expect(screen.getByText('Pastel').parentElement?.className).toBe('pastel-card');
  });

  test('keeps Pastel classes and forwards attributes', () => {
    render(Card, {
      class: 'mine',
      role: 'region',
      'aria-label': 'Project',
      children: text('Pastel'),
    });
    const card = screen.getByRole('region', {name: 'Project'});
    expect(card.tagName).toBe('DIV');
    expect(card.classList).toContain('pastel-card');
    expect(card.classList).toContain('mine');
  });
});
