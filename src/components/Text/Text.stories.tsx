import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';
import type { TextStyle } from './Text';

const STYLES: TextStyle[] = [
  'display-1', 'display-2', 'display-3',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'subtitle-1', 'subtitle-2',
  'body-1', 'body-2',
  'caption', 'overline',
];

const meta = {
  title: 'Foundations/Text',
  component: Text,
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Use one display style per view for a single prominent figure. Below 768 px, display-1, display-2 and display-3 scale down to 112, 80 and 64 px. The legacy "display" style aliases display-1.' } },
  },
  tags: ['autodocs'],
  argTypes: {
    style: {
      control: 'select',
      options: STYLES,
      description: 'Typography style — maps to Figma style variants.',
    },
    tone: { control: 'select', options: ['default', 'strong', 'secondary', 'muted', 'error'] },
    align: { control: 'select', options: ['left', 'center', 'right'] },
    fullWidth: { control: 'boolean' },
    as: {
      control: 'text',
      description: 'HTML tag override (e.g. "div", "label").',
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

const FIGMA_BASE = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';
const figma = (nodeId: string) => ({
  design: { type: 'figma', url: `${FIGMA_BASE}${nodeId}` },
});

const SAMPLE = 'Above five feet square';

// ─── Individual style stories ───────────────────────

export const H1: Story = {
  args: { style: 'h1', children: SAMPLE },
  parameters: figma('130-1707'),
};

export const H2: Story = {
  args: { style: 'h2', children: SAMPLE },
  parameters: figma('130-1751'),
};

export const H3: Story = {
  args: { style: 'h3', children: SAMPLE },
  parameters: figma('130-1754'),
};

export const H4: Story = {
  args: { style: 'h4', children: SAMPLE },
  parameters: figma('130-1757'),
};

export const H5: Story = {
  args: { style: 'h5', children: SAMPLE },
  parameters: figma('130-1760'),
};

export const H6: Story = {
  args: { style: 'h6', children: SAMPLE },
  parameters: figma('130-1763'),
};

export const Subtitle1: Story = {
  args: { style: 'subtitle-1', children: SAMPLE },
  parameters: figma('130-1765'),
};

export const Subtitle2: Story = {
  args: { style: 'subtitle-2', children: SAMPLE },
  parameters: figma('130-1768'),
};

export const Body1: Story = {
  args: { style: 'body-1', children: SAMPLE },
  parameters: figma('130-1771'),
};

export const Body2: Story = {
  args: { style: 'body-2', children: SAMPLE },
  parameters: figma('130-1782'),
};

export const Caption: Story = {
  args: { style: 'caption', children: SAMPLE },
  parameters: figma('130-1784'),
};

export const Overline: Story = {
  args: { style: 'overline', children: SAMPLE },
  parameters: figma('130-1786'),
};

export const Display1: Story = {
  args: { style: 'display-1', children: '660' },
  parameters: figma('2426-1598'),
};

export const Display2: Story = {
  args: { style: 'display-2', children: '660' },
  parameters: figma('2426-1598'),
};

export const Display3: Story = {
  args: { style: 'display-3', children: '660' },
  parameters: figma('2426-1598'),
};

export const DisplayAlias: Story = {
  args: { style: 'display', children: '660' },
  parameters: figma('2426-1598'),
};

export const DisplayDark: Story = {
  args: { style: 'display-1', children: '660' },
  globals: { theme: 'dark' },
  parameters: figma('2426-1598'),
};

// ─── All styles overview ────────────────────────────

export const AllStyles: Story = {
  args: { children: SAMPLE },
  parameters: figma('130-1708'),
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 900 }}>
      {STYLES.map((style) => (
        <div key={style} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 11,
              color: 'var(--color-text-secondary)',
              minWidth: 80,
              flexShrink: 0,
            }}
          >
            {style}
          </span>
          <Text style={style}>{style.startsWith('display') ? '660' : SAMPLE}</Text>
        </div>
      ))}
    </div>
  ),
};

export const AlignmentAndWidth: Story = {
  args: {
    style: 'body-1',
    align: 'center',
    fullWidth: true,
    children: 'MonoSchemes UI text fills the available space, wraps when needed, and supports left, center, or right alignment.',
  },
  parameters: figma('2318-303'),
  render: (args) => (
    <div style={{ width: 640, padding: 24, border: '1px dashed var(--color-border-default)' }}>
      <Text {...args} />
    </div>
  ),
};

export const NarrowColumn: Story = {
  args: { style: 'body-2', children: 'Fit-content text should wrap inside this 200px column without overflowing its container.' },
  parameters: figma('2318-313'),
  render: () => (
    <div style={{ width: 200, padding: 16, border: '1px dashed var(--color-border-default)' }}>
      <Text style="body-2">
        Fit-content text should wrap inside this 200px column without overflowing its container.
      </Text>
    </div>
  ),
};

export const Tones: Story = {
  args: { children: 'Booking confirmed' },
  parameters: figma('2980-451'),
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--gap-md)' }}>
      {(['default', 'strong', 'secondary', 'muted', 'error'] as const).map(tone => (
        <Text key={tone} tone={tone}>{tone === 'error' ? 'Booking could not be confirmed' : `Booking confirmed · ${tone}`}</Text>
      ))}
    </div>
  ),
};
