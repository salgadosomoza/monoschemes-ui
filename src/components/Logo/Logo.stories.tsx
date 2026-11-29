import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';
import type { LogoSize, LogoType } from './Logo';

const TYPES: LogoType[] = ['text', 'image', 'icon'];
const SIZES: LogoSize[] = ['sm', 'md', 'lg'];

const meta = {
  title: 'Navigation/App header/Logo',
  component: Logo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: TYPES,
      description: 'Determines the logo content: text label, image, or icon mark.',
    },
    size: { control: 'select', options: SIZES, description: 'sm for compact headers, md for regular headers and footers, and lg for prominent branding.' },
    label: {
      control: 'text',
      description: 'Text label shown when type="text".',
      if: { arg: 'type', eq: 'text' },
    },
    src: {
      control: 'text',
      description: 'Image URL when type="image".',
      if: { arg: 'type', eq: 'image' },
    },
    alt: {
      control: 'text',
      description: 'Alt text for the image.',
      if: { arg: 'type', eq: 'image' },
    },
    mark: {
      control: 'select',
      options: ['search', 'brand-react', 'palette', 'box'],
      if: { arg: 'type', eq: 'icon' },
    },
    href: {
      control: 'text',
      description: 'When provided, wraps the logo in an <a> tag.',
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

const FIGMA_BASE = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';
const figma = (nodeId: string) => ({
  design: { type: 'figma', url: `${FIGMA_BASE}${nodeId}` },
});

export const LogoText: Story = {
  args: { type: 'text', label: 'Logo' },
  parameters: figma('669-1081'),
};

export const LogoImage: Story = {
  args: { type: 'image', alt: 'Logo' },
  parameters: figma('727-2496'),
};

export const LogoIcon: Story = {
  args: { type: 'icon', label: 'MonoSchemes', mark: 'brand-react' },
  parameters: figma('727-2495'),
};

export const LogoIconDark: Story = {
  globals: { theme: 'dark' },
  render: () => (
    <div style={{ padding: 24, background: 'var(--color-bg-page)' }}>
      <Logo type="icon" label="MonoSchemes" mark="brand-react" />
    </div>
  ),
  parameters: figma('727-2495'),
};

export const LargeCombinations: Story = {
  args: { size: 'lg' },
  parameters: figma('727-2495'),
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
      <Logo type="text" size="lg" label="Logo" />
      <Logo type="image" size="lg" />
      <Logo type="icon" size="lg" label="MonoSchemes" mark="brand-react" />
    </div>
  ),
};

export const LargeCombinationsDark: Story = {
  globals: { theme: 'dark' },
  parameters: figma('727-2495'),
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 32, padding: 24, background: 'var(--color-bg-page)' }}>
      <Logo type="text" size="lg" label="Logo" />
      <Logo type="image" size="lg" />
      <Logo type="icon" size="lg" label="MonoSchemes" mark="brand-react" />
    </div>
  ),
};

export const MediumCombinationsDark: Story = {
  globals: { theme: 'dark' },
  parameters: figma('727-2495'),
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 32, padding: 24, background: 'var(--color-bg-page)' }}>
      <Logo type="text" size="md" label="Logo" />
      <Logo type="image" size="md" />
      <Logo type="icon" size="md" label="MonoSchemes" mark="brand-react" />
    </div>
  ),
};

export const AllCombinations: Story = {
  parameters: figma('727-2495'),
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 24 }}>
      <thead>
        <tr>
          {TYPES.map((t) => (
            <th
              key={t}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                fontWeight: 400,
                color: 'var(--color-text-secondary)',
                textAlign: 'center',
                paddingBottom: 8,
              }}
            >
              {t}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style={{ textAlign: 'center' }}>
            <Logo type="text" label="Logo" />
          </td>
          {TYPES.slice(1).map((t) => (
            <td key={t} style={{ textAlign: 'center' }}>
              {t === 'image' ? <Logo type="image" /> : <Logo type="icon" mark="search" />}
            </td>
          ))}
        </tr>
        <tr>
          <td
            colSpan={3}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 11,
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              paddingTop: 8,
            }}
          >
            with href
          </td>
        </tr>
        <tr>
          <td style={{ textAlign: 'center' }}>
            <Logo type="text" label="Logo" href="#" />
          </td>
          <td style={{ textAlign: 'center' }}>
            <Logo type="image" href="#" />
          </td>
          <td style={{ textAlign: 'center' }}>
            <Logo type="icon" mark="search" href="#" />
          </td>
        </tr>
      </tbody>
    </table>
  ),
};
