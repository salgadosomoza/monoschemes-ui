import type { Meta, StoryObj } from '@storybook/react-vite';
import { MonoSchemesProvider } from '../../localization/MonoSchemesProvider';
import { AppHeader } from '../AppHeader';
import { ThemeSwitcher } from './ThemeSwitcher';

const meta = {
  title: 'Foundations/Theme',
  component: ThemeSwitcher,
  tags: ['autodocs'],
  parameters: {
    docs: { description: { component: 'Use ThemeSwitcher in the AppHeader actions slot. It applies the page theme, persists the choice, and follows the system preference until a theme is selected.' } },
  },
} satisfies Meta<typeof ThemeSwitcher>;
export default meta;
type Story = StoryObj<typeof meta>;

export const InAppHeader: Story = {
  render: args => <AppHeader hasNav={false} hasTagline={false} logo={{ type: 'text', label: 'MonoSchemes' }} actions={<ThemeSwitcher {...args} />} />,
};

export const Spanish: Story = {
  render: args => <MonoSchemesProvider locale="es"><ThemeSwitcher {...args} /></MonoSchemesProvider>,
};
