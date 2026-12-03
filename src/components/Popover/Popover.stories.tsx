import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { Text } from '../Text';
import { Popover, type PopoverProps } from '.';

const meta = {
  title: 'Overlays/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/dfbKlfg75bTxikXMn7b2M9/MonoSchemes-Drafts?node-id=66-3242' },
  },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

function SharePopover(props: PopoverProps) {
  const [open, setOpen] = useState(props.defaultOpen ?? false);
  const [copied, setCopied] = useState(false);
  return (
    <Popover {...props} open={open} onOpenChange={setOpen} actions={
      <>
        <Button size="sm" variant="secondary" label={copied ? 'Copied' : 'Copy link'} onClick={() => {
          void navigator.clipboard.writeText(window.location.href).then(() => setCopied(true), () => setCopied(false));
        }} />
        <Button size="sm" label="Done" onClick={() => setOpen(false)} />
      </>
    } />
  );
}

export const ShareThisList: Story = {
  render: args => <SharePopover {...args} />,
  args: {
    defaultOpen: true,
    trigger: <Button size="sm" variant="secondary" label="Share" />,
    title: 'Share this list',
    children: <Text style="body-2">Anyone with the link can view it. They can’t edit.</Text>,
  },
};
