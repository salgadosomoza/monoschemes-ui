import { render, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { List, ListItem } from '.';

it('renders an ordered list with separators only between the rows', () => {
  const { getByRole } = render(<List as="ol"><ListItem title="Kitchen tiles" /><><ListItem title="Living room paint" /></></List>);
  const list = getByRole('list');
  expect(list.tagName).toBe('OL');
  const rows = within(list).getAllByRole('listitem');
  expect(rows[0].querySelector('hr')).toBeTruthy();
  expect(rows[1].querySelector('hr')).toBeNull();
});

it('keeps the action outside the linked content', () => {
  const { container } = render(<List><ListItem title="Kitchen tiles" href="#tiles" action={<button type="button">More actions</button>} /></List>);
  const link = within(container).getByRole('link', { name: 'Kitchen tiles' });
  const button = within(container).getByRole('button', { name: 'More actions' });
  expect(link.getAttribute('href')).toBe('#tiles');
  expect(link.contains(button)).toBe(false);
});
