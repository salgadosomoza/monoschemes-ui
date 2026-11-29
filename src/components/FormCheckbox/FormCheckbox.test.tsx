import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FormCheckbox } from './FormCheckbox';
import { FormRadio } from '../FormRadio';
import { FormToggle } from '../FormToggle';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('selection controls', () => {
  it('keeps the deprecated spelling as a native indeterminate checkbox', () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { rerender } = render(<FormCheckbox status="indeterminated" label="Select rows" />);
    const checkbox = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Select rows' });
    expect(checkbox.indeterminate).toBe(true);
    expect(checkbox.parentElement?.dataset.status).toBe('indeterminate');
    expect(warning).toHaveBeenCalledOnce();
    rerender(<FormCheckbox status="active" label="Select rows" />);
    expect(checkbox.indeterminate).toBe(false);
    expect(checkbox.checked).toBe(true);
  });

  it('sets invalid state on all three native inputs', () => {
    render(<><FormCheckbox error label="Checkbox" /><FormRadio error label="Radio" /><FormToggle error label="Toggle" /></>);
    for (const name of ['Checkbox', 'Radio', 'Toggle']) {
      expect(screen.getByLabelText(name).getAttribute('aria-invalid')).toBe('true');
    }
  });
});
