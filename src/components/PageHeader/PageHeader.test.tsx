import { render, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PageHeader } from '.';

it('renders navigation, title, subtitle, meta and actions in order', () => {
  const { container } = render(<PageHeader title="Project" subtitle="Details" breadcrumb={[{ label: 'Projects', href: '/' }]}
    meta={<span>In progress</span>} actions={<button type="button">Edit</button>} />);
  const header = container.querySelector('header')!;
  expect(header.textContent).toBe('ProjectsProjectDetailsIn progressEdit');
  expect(within(header).getByRole('heading', { level: 1 }).textContent).toBe('Project');
});

it('supports a second-level heading and omits the empty row', () => {
  const { container } = render(<PageHeader title="Projects" headingLevel={2} />);
  expect(within(container).getByRole('heading', { level: 2 }).dataset.style).toBe('h3');
  expect(container.querySelector('.page-header__row')).toBeNull();
});
