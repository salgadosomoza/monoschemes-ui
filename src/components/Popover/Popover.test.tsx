import { fireEvent, render, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Button } from '../Button';
import { Popover } from '.';

it('toggles from the trigger and announces the titled panel', () => {
  const onTrigger = vi.fn();
  const { container } = render(<Popover trigger={<Button label="Share" onClick={onTrigger} />} title="Share this list">Anyone can view</Popover>);
  const view = within(container);
  const trigger = view.getByRole('button', { name: 'Share' });
  fireEvent.click(trigger);
  const panel = view.getByRole('dialog', { name: 'Share this list' });
  expect(trigger.getAttribute('aria-expanded')).toBe('true');
  expect(trigger.getAttribute('aria-controls')).toBe(panel.id);
  fireEvent.click(trigger);
  expect(view.queryByRole('dialog')).toBeNull();
  expect(onTrigger).toHaveBeenCalledTimes(2);
});

it('dismisses outside clicks and returns focus to the trigger on Escape', () => {
  const { container } = render(<Popover trigger={<button type="button">Share</button>} actions={<button type="button">Done</button>}>Content</Popover>);
  const view = within(container);
  const trigger = view.getByRole('button', { name: 'Share' });
  fireEvent.click(trigger);
  const done = view.getByRole('button', { name: 'Done' });
  done.focus();
  fireEvent.keyDown(done, { key: 'Escape' });
  expect(document.activeElement).toBe(trigger);
  expect(view.queryByRole('dialog')).toBeNull();
  fireEvent.click(trigger);
  fireEvent.pointerDown(document.body);
  expect(view.queryByRole('dialog')).toBeNull();
});
