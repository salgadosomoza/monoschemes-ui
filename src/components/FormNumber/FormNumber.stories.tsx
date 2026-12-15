import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormNumber } from '.';

const meta = { title: 'Forms/Number', component: FormNumber, tags: ['autodocs'], decorators: [(Story) => <div style={{ width: 232, maxWidth: '100%' }}><Story /></div>],
  parameters: { layout: 'centered', design: { type: 'figma', url: 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=2502-854' } } } satisfies Meta<typeof FormNumber>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'Quantity', defaultValue: 3, min: 0, max: 10, step: 1 } };
export const WithBoundsAndStep: Story = { args: { label: 'Amount', defaultValue: 2.5, min: 0, max: 10, step: 0.5 } };
export const Controlled: Story = {
  render: function ControlledNumber() {
    const [quantity, setQuantity] = useState<number | null>(3);
    return <FormNumber label="Quantity" value={quantity} onChange={setQuantity} min={0} />;
  },
};
export const Error: Story = { args: { label: 'Quantity', defaultValue: 1, error: true, helperText: 'Choose a valid quantity' } };
export const DefaultDark: Story = { ...Default, globals: { theme: 'dark' } };
