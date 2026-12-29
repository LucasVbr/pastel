import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {describe, expect, test} from 'vitest';
import FruitGroup from './FruitGroup.svelte';
import TwoGroups from './TwoGroups.svelte';

describe('RadioGroup and Radio', () => {
  test('the group is a radiogroup fieldset named by its legend', () => {
    render(FruitGroup);
    const group = screen.getByRole('radiogroup', {name: 'Fruit'});
    expect(group.tagName).toBe('FIELDSET');
    expect(group.className).toBe('pastel-fieldset');
    expect(group.querySelector('legend')?.className).toBe('pastel-label');
  });

  test('each radio is labelled and styled', () => {
    render(FruitGroup);
    const pear = screen.getByRole('radio', {name: 'Pear'});
    expect(pear.className).toBe('pastel-radio');
    expect(pear.closest('label')?.className).toBe('pastel-check');
  });

  test('radios share a name', () => {
    render(FruitGroup);
    const names = screen.getAllByRole('radio').map((r) => (r as HTMLInputElement).name);
    expect(names[0]).not.toBe('');
    expect(new Set(names).size).toBe(1);
  });

  test('uses the given name', () => {
    render(FruitGroup, {name: 'fruit'});
    expect((screen.getByRole('radio', {name: 'Pear'}) as HTMLInputElement).name).toBe('fruit');
  });

  test('checks the bound value and binds the choice', async () => {
    render(FruitGroup);
    expect((screen.getByRole('radio', {name: 'Pear'}) as HTMLInputElement).checked).toBe(true);
    await userEvent.click(screen.getByRole('radio', {name: 'Plum'}));
    expect(screen.getByRole('status').textContent).toBe('plum');
    expect((screen.getByRole('radio', {name: 'Pear'}) as HTMLInputElement).checked).toBe(false);
  });

  test('two groups without a name do not interfere', async () => {
    render(TwoGroups);
    await userEvent.click(screen.getByRole('radio', {name: 'Tea'}));
    await userEvent.click(screen.getByRole('radio', {name: 'Small'}));
    expect((screen.getByRole('radio', {name: 'Tea'}) as HTMLInputElement).checked).toBe(true);
    expect((screen.getByRole('radio', {name: 'Small'}) as HTMLInputElement).checked).toBe(true);
  });

  test('a disabled group disables every radio', () => {
    render(FruitGroup, {disabled: true});
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio.matches(':disabled')).toBe(true);
    }
  });

  test('an error marks the group invalid and is linked to it', () => {
    render(FruitGroup, {error: 'Pick a fruit.'});
    // aria-invalid belongs to the radiogroup: ARIA does not allow it on a radio.
    const group = screen.getByRole('radiogroup', {name: 'Fruit'});
    expect(group.getAttribute('aria-invalid')).toBe('true');
    const describedBy = group.getAttribute('aria-describedby') ?? '';
    expect(document.getElementById(describedBy)?.className).toBe('pastel-error');
    expect(document.getElementById(describedBy)?.textContent).toBe('Pick a fruit.');
  });

  test('a hint is linked to the group, which is not invalid', () => {
    render(FruitGroup, {hint: 'In season only.'});
    const group = screen.getByRole('radiogroup', {name: 'Fruit'});
    expect(document.getElementById(group.getAttribute('aria-describedby') ?? '')?.className).toBe(
      'pastel-hint',
    );
    expect(group.hasAttribute('aria-invalid')).toBe(false);
  });
});
