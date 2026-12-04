import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, FeatureCard, Footer, FooterColumn, Image, Inline, Link, Nav, NavItem, SideNav, SideNavItem, Stack, Stat, Text } from '../../src/components';
import { desktopViewport, mobileViewport, potteryParameters } from './recipe';
import './page-patterns.css';

const meta = { title: 'Patterns/Marketing page', parameters: potteryParameters('3146-5631') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const sections = [{ name: 'How it works', href: '#garden' }, { name: 'Calendar', href: '#calendar' }, { name: 'Members', href: '#members' }];
const goTo = (id: string) => document.getElementById(id)?.scrollIntoView();

function MarketingPage({ compact = false }: { compact?: boolean }) {
  return <>
    <AppHeader logo={{ type: 'text', label: 'North Plot' }} actions={<Button label="Apply for a plot" size="sm" onClick={() => goTo('members')} />}
      nav={<>
        <div className="pattern-page-desktop-nav"><Nav>{sections.map(({ name, href }) => <NavItem key={name} label={name} href={href} />)}</Nav></div>
        <div className="pattern-page-menu"><SideNav heading="North Plot">{sections.map(({ name, href }) => <SideNavItem key={name} label={name} href={href} />)}</SideNav></div>
      </>} />
    <main>
      <section className="pattern-marketing-content pattern-marketing-section pattern-marketing-hero">
        <Stack gap="lg">
          <Text style="overline">Community garden · Valencia</Text>
          <Text as="h1" style="display-3">Grow food together.</Text>
          <Text style="body-1" tone="secondary">Forty-eight plots, shared tools and a seed library at the end of Calle Norte. Bring your own hands; we bring the water.</Text>
          <Inline stackBelow={1024}>
            <Button size="lg" label="Apply for a plot" onClick={() => goTo('members')} />
            <Button size="lg" variant="secondary" label="See the calendar" onClick={() => goTo('calendar')} />
          </Inline>
        </Stack>
        <Image ratio="4:3" width="100%" />
      </section>
      <section className="pattern-marketing-content pattern-marketing-stats pattern-page-stats" aria-label="Garden in numbers">
        <Stat label="Plots" value="48" size={compact ? 'sm' : 'md'} />
        <Stat label="Members" value="120" size={compact ? 'sm' : 'md'} />
        <Stat label="Running since" value="2019" size={compact ? 'sm' : 'md'} />
        <Stat label="Harvest shared last year" value="640" unit="kg" size={compact ? 'sm' : 'md'} />
      </section>
      <div className="pattern-marketing-content pattern-marketing-section">
        <Stack gap="xl">
          <Stack as="section" id="garden" gap="lg">
            <Text as="h2" style="h3">How the garden works</Text>
            <div className="pattern-marketing-cards" id="calendar">
              <FeatureCard icon="tool" title="Shared tools" description="Spades, barrows and hoses live in the shed. Book them on the board by the gate." />
              <FeatureCard icon="calendar" title="Weekend workdays" description="Every second Saturday we fix paths, turn the compost and share breakfast." />
              <FeatureCard icon="circle-check" title="Seed library" description="Take a packet in spring, bring seeds back in autumn. Tomatoes go fast." />
            </div>
          </Stack>
          <Inline as="section" id="members" className="pattern-marketing-cta" justify="between" stackBelow={1024}>
            <Stack gap="xs">
              <Text as="h2" style="h4">Plots open again in March.</Text>
              <Text style="body-1" tone="secondary">Leave your name and we will write when a plot is free. No experience needed.</Text>
            </Stack>
            <Button size="lg" label="Join the waiting list" onClick={() => goTo('contact')} />
          </Inline>
        </Stack>
      </div>
    </main>
    <div id="contact">
      <Footer brandName="North Plot" brandDescription="A community garden run by its neighbours." legal="© 2026 North Plot community garden."
        columns={<>
          <FooterColumn heading="Garden"><Link label="How it works" href="#garden" /><Link label="Calendar" href="#calendar" /><Link label="Plot map" href="#garden" /></FooterColumn>
          <FooterColumn heading="Members"><Link label="Apply for a plot" href="#members" /><Link label="Seed library" href="#garden" /><Link label="Tool board" href="#garden" /></FooterColumn>
          <FooterColumn heading="Visit"><Link label="Opening hours" href="#calendar" /><Link label="How to get here" href="#garden" /><Link label="Contact" href="#contact" /></FooterColumn>
        </>} />
    </div>
  </>;
}

export const Example: Story = { render: () => <MarketingPage />, globals: desktopViewport };
export const ExampleDark: Story = { ...Example, globals: { ...desktopViewport, theme: 'dark' } };
export const ExampleMobile: Story = { render: () => <MarketingPage compact />, globals: mobileViewport };
