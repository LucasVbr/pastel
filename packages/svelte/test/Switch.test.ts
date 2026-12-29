import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {describe, expect, test} from 'vitest';
import Switch from '../src/lib/Switch.svelte';
import BoundSwitch from './BoundSwitch.svelte';

describe('Switch', () => {
  test('is a switch named by its label, in a field', () => {
    const {container} = render(Switch, {label: 'Dark mode'});
    const toggle = screen.getByRole('switch', {name: 'Dark mode'});
    expect(toggle.getAttribute('type')).toBe('checkbox');
    expect(toggle.className).toBe('pastel-switch');
    expect(toggle.closest('label')?.className).toBe('pastel-check');
    expect(container.firstElementChild?.className).toBe('pastel-field');
  });

  test('binds checked with a click', async () => {
    render(BoundSwitch);
    await userEvent.click(screen.getByRole('switch'));
    expect(screen.getByRole('status').textContent).toBe('true');
  });

  test('binds checked with the space key', async () => {
    render(BoundSwitch);
    screen.getByRole('switch').focus();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('status').textContent).toBe('true');
  });

  test('an error marks the switch invalid and is linked to it', () => {
    render(Switch, {label: 'Backups', id: 'backups', error: 'Backups need a plan.'});
    const toggle = screen.getByRole('switch');
    expect(toggle.getAttribute('aria-invalid')).toBe('true');
    expect(toggle.getAttribute('aria-describedby')).toBe('backups-error');
  });

  test('forwards attributes to the input', () => {
    render(Switch, {label: 'Backups', name: 'backups', disabled: true});
    const toggle = screen.getByRole('switch') as HTMLInputElement;
    expect(toggle.name).toBe('backups');
    expect(toggle.disabled).toBe(true);
  });
});
