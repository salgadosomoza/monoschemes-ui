import type { Meta, StoryObj } from '@storybook/react-vite';
import { Article } from '../../src/components/Prose/Prose.stories';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';

const meta = { title: 'Patterns/Article content', parameters: { ...patternParameters('3024-3738'), layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = { ...Article, globals: desktopViewport };
export const Mobile: Story = { ...Article, globals: mobileViewport };
