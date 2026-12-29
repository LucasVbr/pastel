import {render, screen} from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import {createRawSnippet} from 'svelte';
import {describe, expect, test, vi} from 'vitest';
import Alert from '../src/lib/Alert.svelte';
import BoundAlert from './BoundAlert.svelte';

const text = (value: string) => createRawSnippet(() => ({render: () => `<span>${value}</span>`}));

describe('Alert', () => {
  test('renders its content in the body', () => {
    const {container} = render(Alert, {children: text('Saved.')});
    const alert = container.firstElementChild as HTMLElement;
    expect(alert.className).toBe('pastel-alert');
    expect(alert.querySelector('.pastel-alert__body')?.textContent).toBe('Saved.');
  });

  test('shows a title', () => {
    const {container} = render(Alert, {
      title: 'Payment declined',
      children: text('Update your card.'),
    });
    expect(container.querySelector('.pastel-alert__title')?.textContent).toBe('Payment declined');
  });

  test('maps the tone to a class, info being the default', () => {
    const {container} = render(Alert, {tone: 'danger', children: text('x')});
    expect(container.firstElementChild?.classList).toContain('pastel-alert--danger');
    const info = render(Alert, {tone: 'info', children: text('x')});
    expect(info.container.firstElementChild?.className).toBe('pastel-alert');
  });

  test('has no live role by default', () => {
    const {container} = render(Alert, {tone: 'danger', children: text('x')});
    expect(container.firstElementChild?.hasAttribute('role')).toBe(false);
  });

  test('live makes a danger alert an alert and the others a status', () => {
    render(Alert, {tone: 'danger', live: true, children: text('Failed.')});
    expect(screen.getByRole('alert').textContent).toContain('Failed.');
    render(Alert, {tone: 'success', live: true, children: text('Saved.')});
    expect(screen.getByRole('status').textContent).toContain('Saved.');
  });

  test('dismissible shows a close button named Dismiss, or the given label', () => {
    render(Alert, {dismissible: true, children: text('x')});
    expect(screen.getByRole('button', {name: 'Dismiss'})).toBeTruthy();
    render(Alert, {dismissible: true, dismissLabel: 'Fermer', children: text('x')});
    expect(screen.getByRole('button', {name: 'Fermer'})).toBeTruthy();
  });

  test('closing hides it, unbinds open and calls ondismiss', async () => {
    const ondismiss = vi.fn();
    render(BoundAlert, {ondismiss});
    await userEvent.click(screen.getByRole('button', {name: 'Dismiss'}));
    expect(screen.queryByText('Saved.')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe('open=false');
    expect(ondismiss).toHaveBeenCalledOnce();
  });

  test('reopening shows it again', async () => {
    render(BoundAlert);
    await userEvent.click(screen.getByRole('button', {name: 'Dismiss'}));
    await userEvent.click(screen.getByRole('button', {name: 'Reopen'}));
    expect(screen.getByText('Saved.')).toBeTruthy();
  });

  test('renders an icon before the content', () => {
    const icon = createRawSnippet(() => ({render: () => '<svg aria-hidden="true"></svg>'}));
    const {container} = render(Alert, {icon, children: text('x')});
    const first = container.firstElementChild?.firstElementChild;
    expect(first?.className).toBe('pastel-alert__icon');
    expect(first?.querySelector('svg')).not.toBeNull();
  });

  test('forwards attributes and keeps Pastel classes', () => {
    const {container} = render(Alert, {id: 'note', class: 'mine', children: text('x')});
    const alert = container.firstElementChild as HTMLElement;
    expect(alert.id).toBe('note');
    expect(alert.classList).toContain('pastel-alert');
    expect(alert.classList).toContain('mine');
  });
});
