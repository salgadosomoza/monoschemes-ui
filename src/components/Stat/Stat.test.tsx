import { render, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Stat } from './Stat';

describe('Stat', () => {
  it.each(['sm', 'md'] as const)('renders the %s value as text', size => {
    const { container } = render(<Stat label="Bookings" value="186" size={size} />);

    expect(within(container).getByText('186').tagName).toBe('SPAN');
    expect(container.querySelector('h1, h2, h3, h4, h5, h6')).toBeNull();
  });
});
