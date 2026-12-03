import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Inline } from '../Inline';
import { Tab, TabPanel, Tabs } from '../Tabs';
import { Badge } from '.';

const meta = {
  title: 'Data display/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/dfbKlfg75bTxikXMn7b2M9/MonoSchemes-Drafts?node-id=66-3222' },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const CountsAndDot: Story = {
  args: { label: '3 unread' },
  render: () => (
    <Inline gap="xl">
      <Inline gap="xs">Inbox <Badge count={3} label="3 unread" /></Inline>
      <Inline gap="xs">Comments <Badge count={12} label="12 new comments" /></Inline>
      <Inline gap="xs">Updates <Badge dot label="New updates" /></Inline>
    </Inline>
  ),
};

function BadgeTabs() {
  const [selected, setSelected] = useState('inbox');
  return (
    <Tabs value={selected} onChange={setSelected} aria-label="Messages">
      <Tab value="inbox" label="Inbox" badge={<Badge count={3} label="3 unread" />} />
      <Tab value="updates" label="Updates" badge={<Badge dot label="New updates" />} />
      <TabPanel value="inbox">Inbox messages</TabPanel>
      <TabPanel value="updates">Latest updates</TabPanel>
    </Tabs>
  );
}

export const InTabs: Story = { args: { label: '3 unread' }, render: () => <BadgeTabs /> };
