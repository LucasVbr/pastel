import {render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import Progress from '../src/lib/Progress.svelte';

const bar = () => screen.getByRole('progressbar') as HTMLProgressElement;

describe('Progress', () => {
  test('is named by its label', () => {
    render(Progress, {label: 'Upload', value: 40});
    expect(screen.getByRole('progressbar', {name: 'Upload'}).className).toBe('pastel-progress');
  });

  test('shows the value out of max, 100 by default', () => {
    render(Progress, {label: 'Upload', value: 40});
    expect(bar().value).toBe(40);
    expect(bar().max).toBe(100);
    render(Progress, {label: 'Steps', value: 2, max: 5});
    const steps = screen.getByRole('progressbar', {name: 'Steps'}) as HTMLProgressElement;
    expect(steps.max).toBe(5);
    expect(steps.textContent).toBe('40%');
  });

  test('without a value, it is indeterminate and has no text', () => {
    render(Progress, {label: 'Upload'});
    expect(bar().hasAttribute('value')).toBe(false);
    expect(bar().matches(':indeterminate')).toBe(true);
    expect(bar().textContent).toBe('');
  });

  test('goes back to indeterminate when the value is taken away', async () => {
    const {rerender} = render(Progress, {label: 'Upload', value: 40});
    await rerender({label: 'Upload', value: undefined});
    expect(bar().hasAttribute('value')).toBe(false);
    expect(bar().matches(':indeterminate')).toBe(true);
    expect(bar().textContent).toBe('');
  });

  test('the fallback text is a rounded percentage', () => {
    render(Progress, {label: 'Upload', value: 1, max: 3});
    expect(bar().textContent).toBe('33%');
  });

  test('clamps the fallback text', () => {
    render(Progress, {label: 'Over', value: 150});
    expect(screen.getByRole('progressbar', {name: 'Over'}).textContent).toBe('100%');
    render(Progress, {label: 'Under', value: -5});
    expect(screen.getByRole('progressbar', {name: 'Under'}).textContent).toBe('0%');
  });

  test('links the hint', () => {
    render(Progress, {label: 'Upload', value: 40, id: 'up', hint: '2 of 5 files.'});
    expect(bar().getAttribute('aria-describedby')).toBe('up-hint');
    expect(document.getElementById('up-hint')?.textContent).toBe('2 of 5 files.');
  });

  test('forwards attributes and keeps Pastel classes', () => {
    render(Progress, {label: 'Upload', value: 40, class: 'mine', title: 'Upload'});
    expect(bar().classList).toContain('pastel-progress');
    expect(bar().classList).toContain('mine');
    expect(bar().title).toBe('Upload');
  });
});
