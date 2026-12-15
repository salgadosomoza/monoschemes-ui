import { createElement, type ComponentPropsWithoutRef } from 'react';
import './Stack.css';

export type Gap = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type LayoutTag = 'div' | 'ul' | 'ol' | 'li' | 'section' | 'form' | 'fieldset' | 'nav'
  | 'main' | 'article' | 'aside' | 'header' | 'footer';

export type StackProps<T extends LayoutTag = 'div'> = {
  as?: T;
  gap?: Gap;
  /** Cross-axis alignment. Defaults to stretch. */
  align?: 'start' | 'center' | 'end' | 'stretch';
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'gap' | 'align'>;

export function Stack<T extends LayoutTag = 'div'>({ as, gap = 'md', align = 'stretch', className, style, ...props }: StackProps<T>) {
  return createElement(as ?? 'div', {
    ...props,
    className: ['layout-stack', 'layout-reset', className].filter(Boolean).join(' '),
    style: { ...style, gap: `var(--gap-${gap})`, alignItems: align },
  });
}
