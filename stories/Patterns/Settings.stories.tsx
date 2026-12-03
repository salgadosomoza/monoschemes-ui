import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, Container, FormInput, FormSelect, FormToggle, Nav, NavItem, Tab, TabPanel, Tabs, Text, Inline, Stack } from '../../src/components';
import { desktopViewport, mobileViewport, potteryParameters } from './recipe';
import './recipe-layout.css';
import './pottery.css';

const meta = { title: 'Patterns/Settings', parameters: potteryParameters('3041-4059') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const initialProfile = { name: 'Mar Sala', email: 'mar@studio.example', language: 'English', theme: 'System' };
const options = (values: string[]) => values.map(value => ({ value, label: value }));
const notifications = [
  { title: 'Booking requests', description: 'When someone requests a workshop seat.', enabled: true },
  { title: 'Messages', description: 'When a student sends you a message.', enabled: true },
  { title: 'Weekly summary', description: 'A weekly overview of studio activity.', enabled: false },
  { title: 'Product news', description: 'The latest updates from Studio.', enabled: false },
];

function Settings({ initialTab = 'general' }: { initialTab?: string }) {
  const [tab, setTab] = useState(initialTab);
  const [saved, setSaved] = useState(initialProfile);
  const [draft, setDraft] = useState(initialProfile);
  const [preferences, setPreferences] = useState(notifications.map(item => item.enabled));

  return (
    <>
      <AppHeader logo={{ type: 'text', label: 'Studio' }} nav={
        <Nav>{['Projects', 'Clients', 'Invoices'].map(label => <NavItem key={label} label={label} href={'#' + label.toLowerCase()} />)}</Nav>
      } />
      <Container className="recipe-body">
        <Stack gap="lg">
          <Text as="h1" style="h3" className="recipe-page-title">Settings</Text>
          <Tabs value={tab} onChange={setTab} aria-label="Settings">
            <Tab value="general" label="General" />
            <Tab value="notifications" label="Notifications" />
            <Tab value="security" label="Security" />
            <TabPanel value="general">
              <Stack as="form" gap="lg" className="pottery-settings" onSubmit={event => {
                event.preventDefault();
                setSaved(draft);
              }}>
                <FormInput label="Display name" value={draft.name} required onChange={name => setDraft({ ...draft, name })} />
                <FormInput label="Email" inputType="email" value={draft.email} required helperText="We’ll send account updates to this address." onChange={email => setDraft({ ...draft, email })} />
                <FormSelect label="Language" value={draft.language} options={options(['English', 'Spanish'])} onChange={language => setDraft({ ...draft, language })} />
                <FormSelect label="Theme" value={draft.theme} options={options(['Light', 'Dark', 'System'])} onChange={theme => setDraft({ ...draft, theme })} />
                <Inline gap="sm" justify="end" stackBelow={768} reverse>
                  <Button variant="secondary" label="Cancel" onClick={() => setDraft(saved)} />
                  <Button type="submit" label="Save changes" />
                </Inline>
              </Stack>
            </TabPanel>
            <TabPanel value="notifications">
              <Stack gap="lg" className="pottery-settings">
                <Text tone="secondary">Changes are saved as soon as you switch them.</Text>
                <ul className="pottery-notifications">
                  {notifications.map(({ title, description }, index) => (
                    <Inline as="li" key={title} justify="between" wrap={false}>
                      <Stack gap="xs">
                        <Text style="subtitle-2">{title}</Text>
                        <Text style="body-2" tone="secondary">{description}</Text>
                      </Stack>
                      <FormToggle type="icon" label={title} status={preferences[index] ? 'active' : 'inactive'} onChange={enabled => {
                        setPreferences(values => values.map((value, position) => position === index ? enabled : value));
                      }} />
                    </Inline>
                  ))}
                </ul>
              </Stack>
            </TabPanel>
            <TabPanel value="security"><Text tone="secondary">Manage password and access from your Studio account.</Text></TabPanel>
          </Tabs>
        </Stack>
      </Container>
    </>
  );
}

export const Desktop: Story = { render: () => <Settings />, globals: desktopViewport };
export const Dark: Story = { ...Desktop, globals: { ...desktopViewport, theme: 'dark' } };
export const Mobile: Story = { ...Desktop, globals: mobileViewport };
export const Notifications: Story = { render: () => <Settings initialTab="notifications" />, globals: desktopViewport };
export const NotificationsMobile: Story = { ...Notifications, globals: mobileViewport };
