import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Avatar, Breadcrumb, Button, Container, DescriptionList, Divider, Map, MapMarker, Stat, Tag, Text } from '../../src/components';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';
import { MapCanvas } from '../../src/components/Map/MapCanvas';
import './recipe-layout.css';

const meta = { title: 'Patterns/Detail', parameters: patternParameters('2718-3603') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Detail({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <AppHeader logo={{ type: 'text', label: 'Studio' }} />
      <Container className="recipe-body">
        <Breadcrumb items={[{ label: 'Home', href: '#' }, { label: 'Projects', href: '#' }, { label: 'Mar Sala website' }]} />
        <header>
          <Tag label="In progress" type="subtle" size="sm" />
          <Text as="h1" style={compact ? 'h4' : 'h3'}>Mar Sala website redesign</Text>
          <div className="recipe-actions"><Button variant="secondary" label="Edit" /><Button label="Mark as delivered" /></div>
        </header>
        <div className="recipe-detail__metrics">
          <Stat label="Budget" value="4,800" unit="€" size={compact ? 'sm' : 'md'} />
          <Stat label="Hours" value="62" size={compact ? 'sm' : 'md'} />
          <Stat label="Delivery" value="Dec 12" unit="2026" size={compact ? 'sm' : 'md'} />
        </div>
        <Divider />
        <div className="recipe-detail">
          <div>
            <Text as="h2" style="h5">Description</Text>
            <Text as="p">New bilingual website with portfolio, services and a contact form.</Text>
            <Text as="h2" style="h5">Details</Text>
            <DescriptionList items={[
              { term: 'Client', description: 'Mar Sala Studio' },
              { term: 'Owner', description: 'Àlex Moreno' },
              { term: 'Start date', description: 'Nov 3, 2026' },
              { term: 'Languages', description: 'Spanish, English' },
            ]} />
          </div>
          <aside className="recipe-form__content">
            <section>
              <Text as="h2" style="overline">Team</Text>
              <Avatar type="initials" size="sm" initials="AM" />
              <Text as="span"> Àlex Moreno</Text>
            </section>
            <section>
              <Text as="h2" style="overline">Location</Text>
              <Map ratio="4:3" label="Mar Sala Studio location" showControls={false} attribution={null}>
                <div className="recipe-detail__map">
                  <MapCanvas />
                  <MapMarker accessibleName="Mar Sala Studio, Carrer de Verdi 12" selected />
                </div>
              </Map>
              <Text as="p" style="body-2" tone="secondary">Carrer de Verdi, 12 · Gràcia, Barcelona</Text>
            </section>
          </aside>
        </div>
      </Container>
    </>
  );
}

export const Desktop: Story = { render: () => <Detail />, globals: desktopViewport };
export const Dark: Story = { ...Desktop, globals: { ...desktopViewport, theme: 'dark' } };
export const Mobile: Story = { render: () => <Detail compact />, globals: mobileViewport };
