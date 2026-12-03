import { render, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { BarChart, LineChart } from '.';

it('renders one bar per value and exposes the formatted values in a data table', () => {
  const { container } = render(<BarChart title="Hours" data={[{ label: 'Mon', value: 5 }, { label: 'Tue', value: 9 }]} valueFormat={value => `${value} h`} />);
  const chart = within(container).getByRole('img', { name: 'Hours' });
  expect(chart.querySelectorAll('rect')).toHaveLength(2);
  const table = within(container).getByRole('table', { name: 'Hours' });
  expect(table.classList.contains('mono-chart__table')).toBe(true);
  expect(within(table).getByRole('cell', { name: '9 h' })).toBeTruthy();
});

it('distinguishes three series by stroke and limits the data table to those series', () => {
  const { container } = render(<LineChart title="Tasks" series={['Done', 'Planned', 'Stretch', 'Extra'].map(name =>
    ({ name, points: [{ x: 'Mon', y: 1 }, { x: 'Tue', y: 2 }] }),
  )} />);
  const chart = within(container).getByRole('img', { name: 'Tasks' });
  expect([...chart.querySelectorAll('polyline')].map(line => line.getAttribute('stroke-dasharray')))
    .toEqual([null, '6 4', '1 4']);
  const table = within(container).getByRole('table', { name: 'Tasks' });
  expect(within(table).getAllByRole('columnheader')).toHaveLength(4);
});
