import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Container, FormCheckbox, FormToggle, Inline, Link, Stack, Text } from './index';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('compatible component props', () => {
  it('accepts short Link sizes and React children while keeping legacy sizes', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { rerender } = render(<Link size="small" label="Old link" href="/old" />);
    expect(screen.getByRole('link', { name: 'Old link' }).dataset.size).toBe('small');
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('deprecated'));
    rerender(<Link size="sm" label="Old link" href="/new"><strong>New link</strong></Link>);
    expect(screen.getByRole('link', { name: 'New link' }).dataset.size).toBe('small');
  });

  it.each([FormCheckbox, FormToggle])('supports controlled and default boolean state', Control => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const changed = vi.fn();
    const { rerender } = render(<Control label="Updates" checked={false} status="active" onChange={changed} />);
    const input = screen.getByRole<HTMLInputElement>('checkbox');
    expect(input.checked).toBe(false);
    fireEvent.click(input);
    expect(changed).toHaveBeenLastCalledWith(true);
    expect(input.checked).toBe(false);
    rerender(<Control key="uncontrolled" label="Updates" defaultChecked onChange={changed} />);
    const uncontrolled = screen.getByRole<HTMLInputElement>('checkbox');
    expect(uncontrolled.checked).toBe(true);
    fireEvent.click(uncontrolled);
    expect(uncontrolled.checked).toBe(false);
    expect(changed).toHaveBeenLastCalledWith(false);
  });

  it('retains the mixed Checkbox state and lets an explicit checked prop override it', () => {
    const { rerender } = render(<FormCheckbox label="All items" status="indeterminate" />);
    const input = screen.getByRole<HTMLInputElement>('checkbox');
    expect(input.indeterminate).toBe(true);
    rerender(<FormCheckbox label="All items" status="indeterminate" checked />);
    expect(input.indeterminate).toBe(false);
    expect(input.checked).toBe(true);
  });

  it('passes Text attributes through and supports semantic layout tags', () => {
    render(
      <Stack as="main" aria-labelledby="heading">
        <Container as="article">
          <Inline as="header">
            <Text as="h1" id="heading" role="heading" aria-level={1} data-context="docs">Examples</Text>
          </Inline>
        </Container>
      </Stack>,
    );
    expect(screen.getByRole('main', { name: 'Examples' }).tagName).toBe('MAIN');
    expect(screen.getByRole('article').tagName).toBe('ARTICLE');
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.closest('header')).not.toBeNull();
    expect(heading.getAttribute('data-context')).toBe('docs');
    cleanup();
    render(<Container as="main">Content</Container>);
    expect(screen.getByRole('main').tagName).toBe('MAIN');
  });
});
