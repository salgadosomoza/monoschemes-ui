import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AgentStatus, Composer, FormCombobox, FormColorField, FormPassword, Gallery, Pagination, Table } from '../components';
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

  it('localizes controls, accessible names, collection counts, and empty states', () => {
    render(
      <MonoSchemesProvider locale="es">
        <FormColorField label="Fondo" value="#000000" onChange={() => undefined} />
        <FormCombobox label="Ciudad" options={[]} />
        <Gallery images={[{ src: '/photo.png', alt: 'Patio' }]} />
        <Pagination page={1234} pageCount={1300} onPageChange={() => undefined} />
        <Table data={[]} columns={[{ key: 'name', label: 'Nombre' }]} searchable />
      </MonoSchemesProvider>,
    );

    expect(screen.getByLabelText('Elegir color para Fondo')).toBeTruthy();
    const search = screen.getByRole('combobox', { name: 'Ciudad' });
    fireEvent.focus(search);
    fireEvent.change(search, { target: { value: 'Madrid' } });
    expect(screen.getByText('Sin coincidencias para «Madrid»')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'Abrir foto 1 de 1: Patio' }).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: 'Página 1234, actual' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Sin datos' })).toBeTruthy();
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
