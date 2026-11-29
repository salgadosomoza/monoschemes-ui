import type { Meta, StoryObj } from '@storybook/react-vite';
import ConsentMeta, { Card, Policy } from '../../src/components/CookieConsent/CookieConsent.stories';
import { desktopViewport, mobileViewport, patternParameters } from './recipe';

const meta = { ...ConsentMeta, title: 'Patterns/Cookie preferences', parameters: patternParameters('3024-3244') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = { ...Policy, parameters: patternParameters('3024-3244'), globals: desktopViewport };
export const Mobile: Story = { ...Policy, parameters: patternParameters('3024-3244'), globals: mobileViewport };
export const MobileBanner: Story = { ...Card, globals: mobileViewport };
