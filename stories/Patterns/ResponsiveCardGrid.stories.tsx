import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Container, FeatureCard, Grid, Text, Stack } from '../../src/components';
import type { FeatureCardProps } from '../../src/components';
import { desktopViewport, mobileViewport, potteryParameters } from './recipe';
import './recipe-layout.css';
import './pottery.css';

const meta = { title: 'Patterns/Responsive card grid', parameters: potteryParameters('3050-5198') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const guides: FeatureCardProps[] = [
  { icon: 'tool', title: 'Wedging clay', description: 'Prepare a smooth, even lump of clay and work out air pockets.' },
  { icon: 'adjustments', title: 'Centering', description: 'Bring the clay into balance on the wheel.' },
  { icon: 'pencil', title: 'Trimming', description: 'Refine leather-hard forms and shape a clean foot ring.' },
  { icon: 'ruler-measure', title: 'Hand-building', description: 'Make forms with slabs, coils, and pinching.' },
  { icon: 'palette', title: 'Surface decoration', description: 'Add texture and pattern with slips, stamps, and carving.' },
  { icon: 'palette', title: 'Glazing', description: 'Choose a glaze and apply an even coat before firing.' },
  { icon: 'arrow-up', title: 'Firing schedules', description: 'Plan the heating and cooling stages for your clay and glaze.' },
  { icon: 'tool', title: 'Kiln care', description: 'Keep shelves, elements, and kiln furniture ready for the next firing.' },
  { icon: 'alert-circle', title: 'Studio safety', description: 'Reduce dust and handle tools and materials safely.' },
  { icon: 'refresh', title: 'Recycling clay', description: 'Reclaim scraps and get them ready to use again.' },
];

function StudioGuides() {
  return (
    <>
      <AppHeader logo={{ type: 'text', label: 'Studio' }} />
      <Container className="recipe-body">
        <Stack gap="lg">
          <Stack gap="xs">
            <Text as="h1" style="h3" className="recipe-page-title">Studio guides</Text>
            <Text tone="secondary">Short guides for every stage, from raw clay to the kiln.</Text>
          </Stack>
          <Grid minItemWidth="240px" className="pottery-grid">
            {guides.map(guide => <FeatureCard key={guide.title} {...guide} />)}
          </Grid>
        </Stack>
      </Container>
    </>
  );
}

export const Desktop: Story = { render: () => <StudioGuides />, globals: desktopViewport };
export const Dark: Story = { ...Desktop, globals: { ...desktopViewport, theme: 'dark' } };
export const Tablet: Story = {
  ...Desktop,
  globals: { viewport: { value: '768-1024', isRotated: false } },
};
export const Mobile: Story = { ...Desktop, globals: mobileViewport };
