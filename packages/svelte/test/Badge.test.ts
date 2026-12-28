import {render, screen} from '@testing-library/svelte';
import {createRawSnippet} from 'svelte';
import {describe, expect, test} from 'vitest';
import Badge from '../src/lib/Badge.svelte';

const text = (value: string) => createRawSnippet(() => ({render: () => `<span>${value}</span>`}));

describe('Badge', () => {
  test('renders a neutral badge', () => {
    render(Badge, {children: text('Draft')});
    expect(screen.getByText('Draft').parentElement?.className).toBe('pastel-badge');
  });

  test('maps tone to a class', () => {
    render(Badge, {tone: 'success', children: text('Published')});
    expect(screen.getByText('Published').parentElement?.classList).toContain(
      'pastel-badge--success',
    );
  });

  test('keeps Pastel classes and forwards attributes', () => {
    render(Badge, {class: 'mine', title: 'State', children: text('Draft')});
    const badge = screen.getByTitle('State');
    expect(badge.tagName).toBe('SPAN');
    expect(badge.classList).toContain('pastel-badge');
    expect(badge.classList).toContain('mine');
  });
});
