import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Inline } from '.';

it('applies the responsive stack and reversal to the requested row', () => {
  const { getByLabelText } = render(<Inline gap="lg" stackBelow={768} reverse aria-label="Actions" />);
  const row = getByLabelText('Actions');
  expect(row.style.gap).toBe('var(--gap-lg)');
  expect(row.dataset.stackBelow).toBe('768');
  expect(row.dataset.reverse).toBe('true');
});
