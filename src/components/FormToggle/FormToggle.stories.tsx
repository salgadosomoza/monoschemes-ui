import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormToggle } from './FormToggle';
import type { FormToggleType, FormToggleStatus } from './FormToggle';

const TYPES: FormToggleType[] = ['label', 'icon'];
const STATUSES: FormToggleStatus[] = ['inactive', 'active'];

const meta = {
  title: 'Forms/Toggle',
  component: FormToggle,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: TYPES },
    status: { control: 'select', options: STATUSES },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof FormToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

const FIGMA_BASE = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';
const figma = (nodeId: string) => ({
  design: { type: 'figma', url: `${FIGMA_BASE}${nodeId}` },
});

// Uncontrolled — no status prop → internal useState drives rendering.
// Click this to verify interactivity; check the browser console for logs.
export const Interactive: Story = {
  parameters: figma('444-3173'),
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <FormToggle type="label" label="Click me (uncontrolled)" />
      <FormToggle type="icon" label="Icon toggle" />
    </div>
  ),
};

export const LabelInactive: Story = {
  args: { type: 'label', status: 'inactive', label: 'Label' },
  parameters: figma('444-3173'),
};

export const LabelActive: Story = {
  args: { type: 'label', status: 'active', label: 'Label' },
  parameters: figma('444-3173'),
};

export const IconInactive: Story = {
  args: { type: 'icon', status: 'inactive', label: 'Inactive toggle' },
  parameters: figma('444-3173'),
};

export const IconActive: Story = {
  args: { type: 'icon', status: 'active', label: 'Active toggle' },
  parameters: figma('444-3173'),
};

export const AllCombinations: Story = {
  parameters: figma('444-3173'),
  render: () => (
    <table style={{ borderCollapse: 'separate', borderSpacing: 24 }}>
      <thead>
        <tr>
          <th />
          {STATUSES.map((s) => (
            <th key={s} style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 400, color: 'var(--color-text-secondary)' }}>
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {TYPES.map((type) => (
          <tr key={type}>
            <td style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: 'var(--color-text-secondary)', paddingRight: 16 }}>{type}</td>
            {STATUSES.map((status) => (
              <td key={status}>
                <FormToggle type={type} status={status} label={`${type} ${status}`} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

export const Matrix: Story = {
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=444-3173' },
    pseudo: {
      hover: ['.matrix-hover .form-selection'],
      focusVisible: ['.matrix-focus .form-selection__input'],
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--gap-lg)' }}>
      {(['light', 'dark'] as const).map(theme => (
        <section key={theme} data-theme={theme} aria-label={theme} style={{ display: 'grid', gap: 'var(--gap-sm)', padding: 'var(--spacing-md)', background: 'var(--color-bg-page)' }}>
          {(['inactive', 'active'] as const).flatMap(status =>
            (['default', 'hover', 'focus', 'error', 'disabled'] as const).map(state => (
              <div key={`${status}-${state}`} className={`matrix-${state}`}>
                <FormToggle label={`${status} · ${state}`} status={status} error={state === 'error'} disabled={state === 'disabled'} />
              </div>
            )),
          )}
        </section>
      ))}
    </div>
  ),
};
