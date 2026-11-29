import { useLabels } from '../../localization/MonoSchemesProvider';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader } from '.';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { Nav } from '../Nav';
import { NavItem } from '../NavItem';

const meta = {
  title: 'Navigation/App header',
  component: AppHeader,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    hasLogo: { control: 'boolean' },
    hasSiteTitle: { control: 'boolean' },
    hasTagline: { control: 'boolean' },
    hasNav: { control: 'boolean' },
    hasActions: { control: 'boolean' },
    menuOpen: { control: 'boolean' },
    defaultMenuOpen: { control: 'boolean' },
    siteTitle: { control: 'text' },
    tagline: { control: 'text' },
  },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const FIGMA_BASE = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';
const figma = (id: string) => ({ design: { type: 'figma', url: FIGMA_BASE + id } });

const nav = (
  <Nav>
    <NavItem label="Home" href="/" status="active" />
    <NavItem label="Products" href="/products" />
    <NavItem label="About" href="/about" />
    <NavItem label="Contact" href="/contact" />
  </Nav>
);
function HeaderActions() {
  const copy = useLabels('appHeader');
  return <><Avatar type="initials" size="sm" initials="WM" /><Button variant="tertiary" size="sm" iconOnly iconLeft="menu-2" label={copy.openMenu} /></>;
}
const actions = <HeaderActions />;

export const Desktop: Story = {
  render: () => (
    <div style={{ width: 1440, maxWidth: '100%' }}>
      <AppHeader logo={{ type: 'text', label: 'MonoSchemes' }} siteTitle="Design System" tagline="v1.0" nav={nav} actions={actions} />
    </div>
  ),
  parameters: figma('2-45'),
};

export const Tablet: Story = {
  render: () => (
    <div style={{ width: 768, maxWidth: '100%' }}>
      <AppHeader logo={{ type: 'text', label: 'MonoSchemes' }} siteTitle="Design System" tagline="v1.0" nav={nav} />
    </div>
  ),
  parameters: figma('154-835'),
};

export const TabletOpen: Story = {
  render: () => (
    <div style={{ width: 768, maxWidth: '100%' }}>
      <AppHeader logo={{ type: 'text', label: 'MonoSchemes' }} siteTitle="Design System" tagline="v1.0" nav={nav} defaultMenuOpen />
    </div>
  ),
  parameters: figma('2420-994'),
};

export const ActionsWithoutNav: Story = {
  render: () => (
    <div style={{ width: 1440, maxWidth: '100%' }}>
      <AppHeader
        hasNav={false}
        logo={{ type: 'text', label: 'MonoSchemes' }}
        siteTitle="Workspace"
        actions={<><Button variant="secondary" label="Share" /><Avatar type="initials" size="sm" initials="CS" /></>}
      />
    </div>
  ),
  parameters: figma('2-45'),
};

export const DesktopDark: Story = { ...Desktop, globals: { theme: 'dark' } };
export const TabletDark: Story = { ...Tablet, globals: { theme: 'dark' } };
export const TabletOpenDark: Story = { ...TabletOpen, globals: { theme: 'dark' } };

export const ExampleCustomSlots: Story = {
  render: () => (
    <div style={{ width: 1440, maxWidth: '100%' }}>
      <AppHeader
        logo={{ type: 'image', alt: 'Brand' }}
        siteTitle="Workspace"
        tagline="Team settings"
        nav={<Nav aria-label="Workspace navigation"><NavItem label="Overview" href="#overview" status="active" /><NavItem label="People" href="#people" /><NavItem label="Settings" href="#settings" /></Nav>}
        actions={<><Button variant="secondary" label="Share" /><Avatar type="initials" size="sm" initials="CS" /></>}
      />
    </div>
  ),
  parameters: figma('2-45'),
};

export const IconLogo: Story = {
  render: () => (
    <div style={{ width: 1440, maxWidth: '100%' }}>
      <AppHeader
        logo={{ type: 'icon', mark: 'brand-react', label: 'MonoSchemes' }}
        siteTitle="MonoSchemes UI"
        tagline="Design system"
        nav={nav}
        actions={actions}
      />
    </div>
  ),
  parameters: figma('2-45'),
};

export const IconLogoDark: Story = {
  globals: { theme: 'dark' },
  render: () => (
    <div style={{ width: 1440, maxWidth: '100%', background: 'var(--color-bg-page)' }}>
      <AppHeader
        logo={{ type: 'icon', mark: 'brand-react', label: 'MonoSchemes' }}
        siteTitle="MonoSchemes UI"
        tagline="Design system"
        nav={nav}
        actions={actions}
      />
    </div>
  ),
  parameters: figma('2-45'),
};

export const Mobile: Story = {
  render: () => (
    <div style={{ width: 360, maxWidth: '100%' }}>
      <AppHeader logo={{ type: 'text', label: 'MonoSchemes' }} nav={nav} />
    </div>
  ),
  parameters: {
    viewport: { defaultViewport: 'mobile360' },
    ...figma('154-835'),
  },
};

export const LogoSizes: Story = {
  parameters: figma('2420-1013'),
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gap-sm)' }}>
      {(['light', 'dark'] as const).map(theme => (
        <div key={theme} data-theme={theme}>
          {(['text', 'image', 'icon'] as const).map(type => (
            <AppHeader key={type} logo={{ type, label: 'MonoSchemes' }} nav={nav} />
          ))}
          <AppHeader logo={{ type: 'image', size: 'lg' }} nav={nav} />
        </div>
      ))}
    </div>
  ),
};
