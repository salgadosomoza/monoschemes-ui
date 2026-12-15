import { createElement, type ComponentPropsWithoutRef } from 'react';
import type { Gap, LayoutTag } from '../Stack/Stack';
import '../Stack/Stack.css';
import './Inline.css';

export type InlineProps<T extends LayoutTag = 'div'> = {
  as?: T;
  gap?: Gap;
  align?: 'start' | 'center' | 'end' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between';
  /** Wraps items onto additional rows. Defaults to true. */
  wrap?: boolean;
  stackBelow?: 768 | 1024;
  reverse?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'gap' | 'align'>;

export function Inline<T extends LayoutTag = 'div'>({
  as, gap = 'md', align = 'center', justify = 'start', wrap = true, stackBelow, reverse = false, className, style, ...props
}: InlineProps<T>) {
  return createElement(as ?? 'div', {
    ...props,
    className: ['layout-inline', 'layout-reset', className].filter(Boolean).join(' '),
    'data-stack-below': stackBelow,
    'data-reverse': stackBelow && reverse ? true : undefined,
    style: {
      ...style,
      gap: `var(--gap-${gap})`,
      alignItems: align,
      justifyContent: justify === 'between' ? 'space-between' : justify,
      flexWrap: wrap ? 'wrap' : 'nowrap',
    },
  });
}
