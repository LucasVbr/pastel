import {fireEvent, render, screen} from '@testing-library/svelte';
import {describe, expect, test} from 'vitest';
import Avatar from '../src/lib/Avatar.svelte';

const base = {alt: 'Avatar of Lucas', initials: 'LV'};

describe('Avatar', () => {
  test('shows the image when there is one', () => {
    const {container} = render(Avatar, {...base, src: 'lucas.png'});
    const img = screen.getByAltText('Avatar of Lucas');
    expect(img.tagName).toBe('IMG');
    expect(img.className).toBe('pastel-avatar__image');
    expect(img.getAttribute('src')).toBe('lucas.png');
    expect(container.textContent).not.toContain('LV');
  });

  test('shows the initials without an image, named for assistive tech', () => {
    render(Avatar, base);
    const avatar = screen.getByRole('img', {name: 'Avatar of Lucas'});
    expect(avatar.tagName).toBe('SPAN');
    expect(avatar.className).toBe('pastel-avatar');
    expect(avatar.textContent).toBe('LV');
  });

  test('an empty src counts as no picture', () => {
    render(Avatar, {...base, src: ''});
    expect(document.querySelector('img')).toBeNull();
    expect(screen.getByRole('img', {name: 'Avatar of Lucas'}).textContent).toBe('LV');
  });

  test('falls back to the initials when the image fails', async () => {
    render(Avatar, {...base, src: 'broken.png'});
    await fireEvent.error(screen.getByAltText('Avatar of Lucas'));
    expect(document.querySelector('img')).toBeNull();
    expect(screen.getByRole('img', {name: 'Avatar of Lucas'}).textContent).toBe('LV');
  });

  test('tries the image again when src changes', async () => {
    const {rerender} = render(Avatar, {...base, src: 'broken.png'});
    await fireEvent.error(screen.getByAltText('Avatar of Lucas'));
    await rerender({...base, src: 'other.png'});
    expect(screen.getByAltText('Avatar of Lucas').getAttribute('src')).toBe('other.png');
  });

  test('a decorative avatar is hidden from assistive tech', () => {
    const {container} = render(Avatar, {alt: '', initials: 'LV'});
    const avatar = container.querySelector('.pastel-avatar');
    expect(avatar?.getAttribute('aria-hidden')).toBe('true');
    expect(avatar?.hasAttribute('role')).toBe(false);
    expect(avatar?.hasAttribute('aria-label')).toBe(false);
  });

  test('maps size to a class, medium by default', () => {
    const {container, rerender} = render(Avatar, {...base, size: 'lg'});
    expect(container.querySelector('.pastel-avatar')?.classList).toContain('pastel-avatar--lg');
    rerender({...base, size: 'md'});
    expect(container.querySelector('.pastel-avatar')?.className).toBe('pastel-avatar');
  });

  test('keeps Pastel classes and forwards attributes', () => {
    const {container} = render(Avatar, {...base, src: 'lucas.png', class: 'mine', title: 'Lucas'});
    const avatar = container.querySelector('.pastel-avatar');
    expect(avatar?.tagName).toBe('SPAN');
    expect(avatar?.classList).toContain('mine');
    expect(avatar?.getAttribute('title')).toBe('Lucas');
  });
});
