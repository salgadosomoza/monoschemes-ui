import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, Container, FormMultiSelect, FormSelect, SideNav, SideNavItem, Stat, Table, Text, Stack } from '../../src/components';
import type { TableColumn, TableRowKey } from '../../src/components';
import { desktopViewport, mobileViewport, potteryParameters } from './recipe';
import './recipe-layout.css';
import './pottery.css';

const meta = { title: 'Patterns/Dashboard with filters', parameters: potteryParameters('3044-4329') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const workshops = [
  { title: 'Wheel throwing basics', technique: 'Wheel throwing', level: 'Beginner' },
  { title: 'Raku firing weekend', technique: 'Firing', level: 'Advanced' },
  { title: 'Glazing lab', technique: 'Glazing', level: 'Intermediate' },
  { title: 'Hand-built planters', technique: 'Hand-building', level: 'Intermediate' },
  { title: 'Kids clay morning', technique: 'Hand-building', level: 'Beginner' },
  { title: 'Throwing tall forms', technique: 'Wheel throwing', level: 'Advanced' },
  { title: 'Glaze testing', technique: 'Glazing', level: 'Advanced' },
];
const rows = Array.from({ length: 42 }, (_, index) => {
  const capacity = index < 4 ? 6 : 5;
  const seats = capacity - Number([1, 2, 3].includes(index % 5) || [4, 9, 14].includes(index));
  return {
    ...workshops[index % workshops.length],
    id: index + 1,
    period: index < 14 ? 'This month' : 'Next month',
    status: seats === capacity ? 'Full' : 'Open',
    capacity,
    seats,
    revenue: seats * 50 - (index < 12 ? 5 : 0),
    waitlist: Number(index < 23),
  };
});

const columns: TableColumn[] = [
  { key: 'title', label: 'Workshop', sortable: true },
  { key: 'technique', label: 'Technique', sortable: true },
  { key: 'level', label: 'Level' },
  { key: 'status', label: 'Status' },
  { key: 'seats', label: 'Seats', sortable: true, align: 'right' },
];
const toOptions = (values: string[]) => [...new Set(values)].map(value => ({ value, label: value }));

function WorkshopNav() {
  return (
    <SideNav heading="Studio" showHeading={false}>
      {['Overview', 'Workshops', 'Students', 'Calendar', 'Settings'].map(label =>
        <SideNavItem key={label} label={label} selected={label === 'Workshops'} href={'#' + label.toLowerCase()} />
      )}
    </SideNav>
  );
}

function Dashboard({ compact = false }: { compact?: boolean }) {
  const [techniques, setTechniques] = useState<string[]>([]);
  const [levels, setLevels] = useState<string[]>([]);
  const [period, setPeriod] = useState('All dates');
  const [selected, setSelected] = useState<TableRowKey[]>([1, 2]);
  const filtered = rows.filter(row =>
    (!techniques.length || techniques.includes(row.technique)) &&
    (!levels.length || levels.includes(row.level)) &&
    (period === 'All dates' || period === row.period)
  );
  const bookings = filtered.reduce((total, row) => total + row.seats, 0);
  const capacity = filtered.reduce((total, row) => total + row.capacity, 0);
  const stats = [
    { label: 'Bookings', value: String(bookings) },
    { label: 'Seats filled', value: capacity ? String(Math.round(bookings / capacity * 100)) : '0', unit: '%' },
    { label: 'Revenue', value: filtered.reduce((total, row) => total + row.revenue, 0).toLocaleString('en-GB'), unit: '€' },
    { label: 'Waitlist', value: String(filtered.reduce((total, row) => total + row.waitlist, 0)) },
  ];

  return (
    <>
      <AppHeader logo={{ type: 'text', label: 'Studio' }} nav={<div className="pottery-dashboard__compact-nav"><WorkshopNav /></div>} />
      <Container className="pottery-dashboard">
        <aside><WorkshopNav /></aside>
        <main className="recipe-body" id="workshops">
          <Stack gap="lg">
            <Text as="h1" style="h3" className="recipe-page-title">Workshops</Text>
            <div className="pottery-dashboard__filters">
              <FormMultiSelect label="Technique" placeholder="All techniques" value={techniques} options={toOptions(workshops.map(row => row.technique))} onChange={setTechniques} />
              <FormMultiSelect label="Level" placeholder="All levels" value={levels} options={toOptions(workshops.map(row => row.level))} onChange={setLevels} />
              <FormSelect label="Period" value={period} options={toOptions(['All dates', 'This month', 'Next month'])} onChange={setPeriod} />
              <Button label="Clear filters" variant="tertiary" onClick={() => {
                setTechniques([]);
                setLevels([]);
                setPeriod('All dates');
              }} />
            </div>
            <div className="pottery-dashboard__stats">
              {stats.map(stat => <Stat key={stat.label} {...stat} size={compact ? 'sm' : 'md'} />)}
            </div>
            <Table aria-label="Workshops" columns={columns} data={filtered} selectable getRowKey={row => Number(row.id)}
              selectedKeys={selected.filter(key => filtered.some(row => row.id === key))} onSelectionChange={setSelected} pageSize={10} />
          </Stack>
        </main>
      </Container>
    </>
  );
}

export const Desktop: Story = { render: () => <Dashboard />, globals: desktopViewport };
export const Dark: Story = { ...Desktop, globals: { ...desktopViewport, theme: 'dark' } };
export const Mobile: Story = { render: () => <Dashboard compact />, globals: mobileViewport };
