import { render, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { NavItem } from '../NavItem';
import { Tab, TabPanel, Tabs } from '../Tabs';
import { Badge } from '.';

it('caps the visible count while keeping the accessible label in the nav item name', () => {
  const { container } = render(<NavItem href="#inbox" label="Inbox" badge={<Badge count={120} max={99} label="120 unread" />} />);
  const link = within(container).getByRole('link', { name: 'Inbox 120 unread' });
  expect(within(link).getByText('99+').getAttribute('aria-hidden')).toBe('true');
});

it('renders a dot in a tab and omits the badge when the count is zero', () => {
  const { container, rerender } = render(<Badge count={0} label="No updates" />);
  expect(container.firstChild).toBeNull();

  rerender(<Tabs value="updates" onChange={() => {}} aria-label="Messages">
    <Tab value="updates" label="Updates" badge={<Badge dot label="New updates" />} />
    <TabPanel value="updates">Updates</TabPanel>
  </Tabs>);
  const tab = within(container).getByRole('tab', { name: 'Updates New updates' });
  expect(tab.querySelector('.badge')?.hasAttribute('data-dot')).toBe(true);
});
