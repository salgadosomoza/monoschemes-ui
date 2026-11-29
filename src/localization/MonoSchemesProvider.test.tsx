import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AgentStatus, Composer, FormPassword } from '../components';
import { MonoSchemesProvider } from './MonoSchemesProvider';

afterEach(cleanup);

describe('MonoSchemesProvider', () => {
  it('uses translated visible text and accessible names in an agent conversation', () => {
    render(
      <MonoSchemesProvider locale="es-ES">
        <AgentStatus state="thinking" onStop={() => undefined} />
        <Composer />
      </MonoSchemesProvider>,
    );
    expect(screen.getByRole('group', { name: 'Estado del agente' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Detener' })).toBeTruthy();
    expect(screen.getByRole('textbox', { name: 'Escribe al agente' })).toBeTruthy();
    expect(screen.getByPlaceholderText('Pregunta lo que quieras…')).toBeTruthy();
  });

  it('prefers the component label over the provider and uses the locale for other labels', () => {
    const { rerender } = render(
      <MonoSchemesProvider locale="es" labels={{ formPassword: { show: 'Mostrar' } }}>
        <FormPassword labels={{ show: 'Ver contraseña' }} />
      </MonoSchemesProvider>,
    );
    expect(screen.getByRole('button', { name: 'Ver contraseña' })).toBeTruthy();
    expect(screen.getByPlaceholderText('Contraseña')).toBeTruthy();

    rerender(<FormPassword />);
    expect(screen.getByRole('button', { name: 'Show password' })).toBeTruthy();
  });
});
