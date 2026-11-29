import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormCheckbox } from './FormCheckbox';
import type { FormCheckboxType, FormCheckboxStatus } from './FormCheckbox';

const TYPES: FormCheckboxType[] = ['label', 'icon'];
const STATUSES: FormCheckboxStatus[] = ['inactive', 'active', 'indeterminate'];

const meta = {
  title: 'Forms/Checkbox',
  component: FormCheckbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: TYPES },
    status: { control: 'select', options: STATUSES },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof FormCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

const FIGMA_BASE = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';
const figma = (nodeId: string) => ({
  design: { type: 'figma', url: `${FIGMA_BASE}${nodeId}` },
});

// Uncontrolled — no status prop → internal useState drives rendering.
// Click this to verify interactivity; check the browser console for logs.
export const Interactive: Story = {
  parameters: figma('24-126'),
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <FormCheckbox type="label" label="Click me (uncontrolled)" />
      <FormCheckbox type="icon" label="Icon checkbox" />
    </div>
  ),
};

export const LabelInactive: Story = {
  args: { type: 'label', status: 'inactive', label: 'Label' },
  parameters: figma('24-125'),
};

export const IconInactive: Story = {
  args: { type: 'icon', status: 'inactive', label: 'Inactive checkbox' },
  parameters: figma('24-124'),
};

export const LabelActive: Story = {
  args: { type: 'label', status: 'active', label: 'Label' },
  parameters: figma('24-123'),
};

export const IconActive: Story = {
  args: { type: 'icon', status: 'active', label: 'Active checkbox' },
  parameters: figma('24-122'),
};

export const LabelIndeterminated: Story = {
  args: { type: 'label', status: 'indeterminate', label: 'Label' },
  parameters: figma('24-121'),
};

export const IconIndeterminated: Story = {
  args: { type: 'icon', status: 'indeterminate', label: 'Indeterminate checkbox' },
  parameters: figma('24-120'),
};

export const AllCombinations: Story = {
  parameters: figma('24-126'),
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
                <FormCheckbox type={type} status={status} label={`${type} ${status}`} />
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
    design: { type: 'figma', url: 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=24-126' },
    pseudo: {
      hover: ['.matrix-hover .form-selection'],
      focusVisible: ['.matrix-focus .form-selection__input'],
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--gap-lg)' }}>
      {(['light', 'dark'] as const).map(theme => (
        <section key={theme} data-theme={theme} aria-label={theme} style={{ display: 'grid', gap: 'var(--gap-sm)', padding: 'var(--spacing-md)', background: 'var(--color-bg-page)' }}>
          {(['inactive', 'active', 'indeterminate'] as const).flatMap(status =>
            (['default', 'hover', 'focus', 'error', 'disabled'] as const).map(state => (
              <div key={`${status}-${state}`} className={`matrix-${state}`}>
                <FormCheckbox label={`${status} · ${state}`} status={status} error={state === 'error'} disabled={state === 'disabled'} />
              </div>
            )),
          )}
        </section>
      ))}
    </div>
  ),
};
