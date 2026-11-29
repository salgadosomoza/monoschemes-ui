import type { Meta, StoryObj } from '@storybook/react-vite';
import { AgentStatus, Composer, FormPassword, Pagination, Rating } from '../components';
import { MonoSchemesProvider } from './MonoSchemesProvider';

const meta = {
  title: 'Foundations/Languages',
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=2980-479' },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Spanish: Story = {
  render: () => (
    <MonoSchemesProvider locale="es">
      <div style={{ display: 'grid', gap: 'var(--spacing-lg)', maxWidth: 640 }}>
        <Rating value={4.8} type="compact" count={128} />
        <FormPassword label="Contraseña" />
        <Pagination page={2} pageCount={4} onPageChange={() => undefined} />
        <AgentStatus state="thinking" onStop={() => undefined} />
        <Composer />
      </div>
    </MonoSchemesProvider>
  ),
};
