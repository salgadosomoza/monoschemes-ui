import { act, cleanup, fireEvent, render, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { ConfirmDialog } from '.';

const props = { open: true, title: 'Delete list?', description: 'This can’t be undone.', confirmLabel: 'Delete list' };
const dialogMethods = { showModal: true, close: false } as const;
const originalMethods = Object.getOwnPropertyDescriptors(HTMLDialogElement.prototype);

beforeEach(() => {
  for (const [name, open] of Object.entries(dialogMethods)) {
    Object.defineProperty(HTMLDialogElement.prototype, name, {
      configurable: true,
      value(this: HTMLDialogElement) { this.open = open; },
    });
  }
});

afterEach(() => {
  cleanup();
  for (const name of Object.keys(dialogMethods) as (keyof typeof dialogMethods)[]) {
    const original = originalMethods[name];
    if (original) Object.defineProperty(HTMLDialogElement.prototype, name, original);
    else Reflect.deleteProperty(HTMLDialogElement.prototype, name);
  }
});

it('focuses Cancel and requests closure on Escape', () => {
  const onOpenChange = vi.fn();
  const { getByRole } = render(<ConfirmDialog {...props} onConfirm={vi.fn()} onOpenChange={onOpenChange} />);
  const dialog = getByRole('dialog', { name: props.title });
  expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: 'Cancel' }));
  fireEvent(dialog, new Event('cancel', { cancelable: true }));
  expect(onOpenChange).toHaveBeenCalledWith(false);
});

it('requires an exact match and closes only after the confirmation promise resolves', async () => {
  let complete!: () => void;
  const onConfirm = vi.fn(() => new Promise<void>(resolve => { complete = resolve; }));
  const onOpenChange = vi.fn();
  const { getByRole } = render(<ConfirmDialog {...props} confirmText="Kitchen" onConfirm={onConfirm} onOpenChange={onOpenChange} />);
  const submit = getByRole('button', { name: 'Delete list' });
  expect(submit.hasAttribute('disabled')).toBe(true);
  fireEvent.change(getByRole('textbox'), { target: { value: 'Kitchen' } });
  expect(submit.hasAttribute('disabled')).toBe(false);
  fireEvent.click(submit);
  expect(submit.getAttribute('aria-busy')).toBe('true');
  expect(onOpenChange).not.toHaveBeenCalled();
  await act(async () => complete());
  expect(onOpenChange).toHaveBeenCalledWith(false);
});
