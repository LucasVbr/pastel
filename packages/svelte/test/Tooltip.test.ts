import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import TipButton from './TipButton.svelte';

describe('Tooltip', () => {
  test('describes its element, which keeps its own name', () => {
    render(TipButton);
    const button = screen.getByRole('button', {name: 'Settings'});
    const tip = document.getElementById(button.getAttribute('aria-describedby') ?? '');
    expect(tip?.textContent).toBe('Account settings');
    expect(tip?.className).toBe('pastel-tooltip');
    expect(tip?.getAttribute('role')).toBe('tooltip');
    expect(tip?.getAttribute('popover')).toBe('manual');
  });
});
