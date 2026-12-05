import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { FormToggle } from '../FormToggle';
import { Stack } from '../Stack';
import { Text } from '../Text';
import { Inline } from '.';

const meta = {
  title: 'Layout/Inline',
  component: Inline,
  tags: ['autodocs'],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=3160-4554' },
  },
} satisfies Meta<typeof Inline>;
export default meta;
type Story = StoryObj<typeof meta>;

function Setting() {
  const [enabled, setEnabled] = useState(true);
  return (
    <Stack as="ul">
      <Inline as="li" justify="between" wrap={false}>
        <Stack gap="xs">
          <Text style="subtitle-2">Booking requests</Text>
          <Text style="body-2">When someone requests a workshop seat.</Text>
        </Stack>
        <FormToggle type="icon" label="Booking requests" status={enabled ? 'active' : 'inactive'} onChange={setEnabled} />
      </Inline>
    </Stack>
  );
}

export const SettingRow: Story = { render: () => <Setting /> };
