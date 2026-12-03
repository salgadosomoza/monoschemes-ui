import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { ConfirmDialog, type ConfirmDialogProps } from '.';

const meta = {
  title: 'Overlays/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/dfbKlfg75bTxikXMn7b2M9/MonoSchemes-Drafts?node-id=66-3285' },
  },
} satisfies Meta<typeof ConfirmDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

function Example(props: ConfirmDialogProps) {
  const [open, setOpen] = useState(props.open);
  return (
    <>
      <Button label="Delete list…" variant="danger" onClick={() => setOpen(true)} />
      <ConfirmDialog {...props} open={open} onOpenChange={setOpen} />
    </>
  );
}

export const Simple: Story = {
  render: args => <Example {...args} />,
  args: {
    open: false, onOpenChange: () => {}, onConfirm: () => {},
    title: 'Delete “Kitchen renovation”?', description: 'Its 14 tasks and 3 files will be deleted. This can’t be undone.',
    confirmLabel: 'Delete list',
  },
};
export const TypedConfirmation: Story = { ...Simple, args: { ...Simple.args, confirmText: 'Kitchen renovation' } };
