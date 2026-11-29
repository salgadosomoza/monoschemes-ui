import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormRadio, RadioGroup } from './FormRadio';
import type { FormRadioType, FormRadioStatus } from './FormRadio';

const TYPES: FormRadioType[] = ['label', 'icon'];
const STATUSES: FormRadioStatus[] = ['inactive', 'active'];

const meta = {
  title: 'Forms/Radio',
  component: FormRadio,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: TYPES },
    status: { control: 'select', options: STATUSES },
    label: { control: 'text' },
    value: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof FormRadio>;

export default meta;
type Story = StoryObj<typeof meta>;

const FIGMA_BASE = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=';
const figma = (nodeId: string) => ({
  design: { type: 'figma', url: `${FIGMA_BASE}${nodeId}` },
});

export const LabelInactive: Story = {
  args: { type: 'label', status: 'inactive', label: 'Label' },
  parameters: figma('75-119'),
};

export const LabelActive: Story = {
  args: { type: 'label', status: 'active', label: 'Label' },
  parameters: figma('75-119'),
};

export const IconInactive: Story = {
  args: { type: 'icon', status: 'inactive', label: 'Inactive radio option' },
  parameters: figma('75-119'),
};

export const IconActive: Story = {
  args: { type: 'icon', status: 'active', label: 'Active radio option' },
  parameters: figma('75-119'),
};

export const AllCombinations: Story = {
  parameters: figma('75-119'),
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
                <FormRadio type={type} status={status} label={`${type} ${status}`} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

export const Group: Story = {
  parameters: figma('75-119'),
  render: () => (
    <RadioGroup defaultValue="b">
      <FormRadio value="a" label="Option A" />
      <FormRadio value="b" label="Option B" />
      <FormRadio value="c" label="Option C" />
    </RadioGroup>
  ),
};

export const Matrix: Story = {
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=75-119' },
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
                <FormRadio label={`${status} · ${state}`} status={status} error={state === 'error'} disabled={state === 'disabled'} />
              </div>
            )),
          )}
        </section>
      ))}
    </div>
  ),
};
