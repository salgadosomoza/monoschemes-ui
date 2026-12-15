import { createElement, type ComponentPropsWithoutRef } from 'react';
import type { LayoutTag } from '../Stack/Stack';
import './Container.css';

export type ContainerProps<T extends LayoutTag = 'div'> = {
  as?: T;
  size?: 'default' | 'full';
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'size'>;

export function Container<T extends LayoutTag = 'div'>({ as, size = 'default', className, ...props }: ContainerProps<T>) {
  return createElement(as ?? 'div', {
    ...props,
    className: ['layout-container', className].filter(Boolean).join(' '),
    'data-size': size,
  });
}
