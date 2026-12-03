import { render } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Grid } from '.';

it('accepts a gap token and warns about a legacy CSS length in development', () => {
  const output = vi.spyOn(console, 'warn').mockImplementation(() => {});
  try {
    const { getByLabelText, rerender } = render(<Grid gap="lg" aria-label="Grid" />);
    expect(getByLabelText('Grid').style.gap).toBe('var(--gap-lg)');
    expect(output).not.toHaveBeenCalled();

    rerender(<Grid gap="18px" aria-label="Grid" />);
    expect(getByLabelText('Grid').style.gap).toBe('18px');
    expect(output).toHaveBeenCalledWith('Grid gap: use xs, sm, md, lg or xl');
  } finally {
    output.mockRestore();
  }
});
