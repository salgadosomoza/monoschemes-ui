import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Stack } from '.';

it('renders a semantic list with a token gap and reset styles', () => {
  const { getByRole } = render(<Stack as="ul" gap="sm" aria-label="Items"><li>One</li></Stack>);
  const list = getByRole('list');
  expect(list.tagName).toBe('UL');
  expect(list.style.gap).toBe('var(--gap-sm)');
  expect(list.classList.contains('layout-reset')).toBe(true);
});
