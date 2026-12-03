import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppHeader, Button, FormCheckbox, FormInput, FormPassword, InlineNotification, Link, Text, Inline, Stack } from '../../src/components';
import { desktopViewport, mobileViewport, potteryParameters } from './recipe';
import './pottery.css';

const meta = { title: 'Patterns/Login', parameters: potteryParameters('3029-3950') } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Login({ initialError = false }: { initialError?: boolean }) {
  const [email, setEmail] = useState(initialError ? 'mar@atelier.example' : '');
  const [failed, setFailed] = useState(initialError);

  return (
    <div className="pottery-login">
      <AppHeader hasNav={false} hasActions={false} logo={{ type: 'text', label: 'Atelier' }} />
      <main>
        <Stack as="form" gap="lg" className="pottery-login__form" onSubmit={event => {
          event.preventDefault();
          setFailed(true);
        }}>
          <Stack gap="xs">
            <Text as="h1" style="h4">Sign in</Text>
            <Text tone="secondary">Welcome back. Use the email of your workspace.</Text>
          </Stack>
          {failed && <InlineNotification type="error" message="The email or password is incorrect. Try again or reset your password." />}
          <FormInput label="Email" inputType="email" autoComplete="username" required value={email} onChange={setEmail} />
          <FormPassword label="Password" autoComplete="current-password" required />
          <Inline justify="between" wrap={false}>
            <FormCheckbox label="Remember me" />
            <Link href="#reset-password" label="Forgot password?" />
          </Inline>
          <Button type="submit" label="Sign in" />
          <Text as="p" style="body-2" tone="secondary">No account yet? <Link href="#create-account" label="Create one" /></Text>
        </Stack>
      </main>
    </div>
  );
}

export const Desktop: Story = { render: () => <Login />, globals: desktopViewport };
export const Dark: Story = { ...Desktop, globals: { ...desktopViewport, theme: 'dark' } };
export const Mobile: Story = { ...Desktop, globals: mobileViewport };
export const MobileError: Story = { render: () => <Login initialError />, globals: mobileViewport };
