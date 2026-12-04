import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, Nav, NavItem, PageHeader, SideNav, SideNavItem, Stack, Stat, Tab, Table, TabPanel, Tabs, Tag, Text } from '../../src/components';
import type { TableColumn, TableRowKey } from '../../src/components';
import { desktopViewport, mobileViewport, potteryParameters } from './recipe';
import './page-patterns.css';

const meta = { title: 'Patterns/App page', parameters: potteryParameters('3146-5630') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const collectionNames = ['All books', 'Novels', 'Essays', 'Poetry', 'Comics', 'Cookbooks'];
const collectionCounts = [312, 42, 61, 38, 97, 74];
const filters = ['All', 'Unread', 'Reading', 'Finished'];
const books = [
  { title: 'Middlemarch', author: 'George Eliot', status: 'Unread', pages: 880 },
  { title: 'The Name of the Rose', author: 'Umberto Eco', status: 'Reading', pages: 512 },
  { title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin', status: 'Reading', pages: 304 },
  { title: 'Invisible Cities', author: 'Italo Calvino', status: 'Finished', pages: 165 },
  { title: 'Pedro Páramo', author: 'Juan Rulfo', status: 'Paused', pages: 124 },
  { title: 'The Blind Assassin', author: 'Margaret Atwood', status: 'Unread', pages: 560 },
];
const columns: TableColumn[] = [
  { key: 'title', label: 'Title', sortable: true },
  { key: 'author', label: 'Author', width: '240px', sortable: true },
  { key: 'status', label: 'Status', width: '160px' },
  { key: 'pages', label: 'Pages', width: '120px', align: 'right', sortable: true },
];

function Collections() {
  return <SideNav heading="Collections">{collectionNames.map((name, index) =>
    <SideNavItem key={name} label={name} count={collectionCounts[index]} selected={name === 'Novels'} href="#novels" />,
  )}</SideNav>;
}

function AppPage({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState('All');
  const [selection, setSelection] = useState<TableRowKey[]>(['The Name of the Rose', 'The Left Hand of Darkness']);
  const rows = books.filter(book => filter === 'All' || book.status === filter).map(book => ({
    ...book, status: <Tag size="sm" type="subtle" label={book.status === 'Unread' ? 'To read' : book.status} />,
  }));
  function renderTable() {
    return <Table columns={columns} data={rows} aria-label="Novel reading list" selectable pageSize={10}
      getRowKey={row => String(row.title)} selectedKeys={selection.filter(key => rows.some(row => row.title === key))}
      onSelectionChange={setSelection}
      selectionActions={<><Button size="sm" variant="secondary" label="Export" /><Button size="sm" variant="danger" label="Delete" /></>} />;
  }

  return <>
    <AppHeader logo={{ type: 'text', label: 'Shelf' }} nav={<>
      <div className="pattern-page-desktop-nav">
        <Nav>{['Library', 'Loans', 'Wishlist'].map(label => <NavItem key={label} label={label} href="#novels" />)}</Nav>
      </div>
      <div className="pattern-page-menu"><Collections /></div>
    </>} />
    <div className="pattern-page-shell">
      <aside className="pattern-page-aside"><Collections /></aside>
      <main className="pattern-app-main" id="novels">
        <Stack gap="xl">
          <PageHeader title="Novels" breadcrumb={[{ label: 'Home', href: '#' }, { label: 'Library', href: '#novels' }, { label: 'Novels' }]}
            meta={<><Tag label="42 books" size="sm" /><Text style="body-2">Updated 2 Dec 2026</Text></>}
            actions={<><Button size="sm" variant="secondary" label="Export" /><Button size="sm" label="Add book" /></>} />
          <div className="pattern-page-stats">
            <Stat label="Read this year" value="23" unit="books" size={compact ? 'sm' : 'md'} />
            <Stat label="On loan" value="4" unit="books" size={compact ? 'sm' : 'md'} />
            <Stat label="Pages read" value="7,840" unit="pages" size={compact ? 'sm' : 'md'} />
            <Stat label="Wishlist" value="18" unit="titles" size={compact ? 'sm' : 'md'} />
          </div>
          <Tabs value={filter} onChange={setFilter} aria-label="Reading status">
            {filters.map(label => <Tab key={label} value={label} label={label} />)}
            {filters.map(label => <TabPanel key={label} value={label}>{label === filter && renderTable()}</TabPanel>)}
          </Tabs>
        </Stack>
      </main>
    </div>
  </>;
}

export const Example: Story = { render: () => <AppPage />, globals: desktopViewport };
export const ExampleDark: Story = { ...Example, globals: { ...desktopViewport, theme: 'dark' } };
export const ExampleMobile: Story = { render: () => <AppPage compact />, globals: mobileViewport };
