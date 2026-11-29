import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Container, Gallery, GalleryViewer, Text } from '../../src/components';
import GalleryMeta from '../../src/components/Gallery/Gallery.stories';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';

const meta = { title: 'Patterns/Photo gallery', parameters: patternParameters('3024-3921') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function PhotoGallery() {
  return (
    <>
      <AppHeader logo={{ type: 'text', label: 'Studio' }} />
      <Container style={{ paddingBlock: 'var(--spacing-lg)' }}>
        <Text as="h1" style="h3">Casa Olivar</Text>
        <Gallery images={GalleryMeta.args.images} />
      </Container>
    </>
  );
}

export const Desktop: Story = { render: () => <PhotoGallery />, globals: desktopViewport };
export const Mobile: Story = { ...Desktop, globals: mobileViewport };
function OpenGallery() {
  const [index, setIndex] = useState<number | null>(0);
  return <>
    <PhotoGallery />
    {index !== null && <GalleryViewer images={GalleryMeta.args.images} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} />}
  </>;
}

export const Viewer: Story = { render: () => <OpenGallery />, globals: desktopViewport };
