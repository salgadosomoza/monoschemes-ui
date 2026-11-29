import type { Meta, StoryObj } from '@storybook/react-vite';
import { FeaturedSections } from '../InverseZone.stories';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';

const meta = { title: 'Patterns/Featured section', parameters: patternParameters('2932-2070') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = { ...FeaturedSections, globals: desktopViewport };
export const Mobile: Story = { ...FeaturedSections, globals: mobileViewport };
