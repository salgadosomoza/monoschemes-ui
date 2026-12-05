import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { FormInput } from '../FormInput';
import { FormSelect } from '../FormSelect';
import { Inline } from '../Inline';
import { Stack } from '.';

const figma = 'https://www.figma.com/design/XZ8yMM8VJihEwmyFaW6sCB/MonoSchemes-kit?node-id=3160-4523';
const meta = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    design: { type: 'figma', url: figma },
    viewport: {
      options: {
        mobile375: { name: '375 px', styles: { width: '375px', height: '640px' } },
      },
    },
  },
} satisfies Meta<typeof Stack>;
export default meta;
type Story = StoryObj<typeof meta>;

function SettingsForm() {
  const language = [{ value: 'en', label: 'English' }, { value: 'es', label: 'Spanish' }];
  const themes = [{ value: 'system', label: 'System' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }];
  return (
    <Stack as="form" gap="lg" style={{ maxInlineSize: 560 }} onSubmit={event => event.preventDefault()}>
      <FormInput label="Display name" />
      <FormSelect label="Language" options={language} />
      <FormSelect label="Theme" options={themes} />
      <Inline gap="sm" justify="end" stackBelow={768} reverse>
        <Button type="reset" variant="secondary" label="Cancel" />
        <Button type="submit" label="Save changes" />
      </Inline>
    </Stack>
  );
}

export const FormWithActions: Story = { render: () => <SettingsForm /> };

export const MobileFormWithActions: Story = {
  ...FormWithActions,
  globals: { viewport: { value: 'mobile375', isRotated: false } },
};
