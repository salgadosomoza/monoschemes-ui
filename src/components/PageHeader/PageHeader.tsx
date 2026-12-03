import type { HTMLAttributes, ReactNode } from 'react';
import { Breadcrumb, type BreadcrumbItem } from '../Breadcrumb';
import { Inline } from '../Inline';
import { Stack } from '../Stack';
import { Text } from '../Text';
import './PageHeader.css';

export interface PageHeaderProps extends HTMLAttributes<HTMLElement> {
  title: string;
  subtitle?: string;
  breadcrumb?: BreadcrumbItem[];
  meta?: ReactNode;
  actions?: ReactNode;
  headingLevel?: 1 | 2;
}

export function PageHeader({ title, subtitle, breadcrumb, meta, actions, headingLevel = 1, className, ...props }: PageHeaderProps) {
  const hasMeta = meta != null && typeof meta !== 'boolean';
  const hasActions = actions != null && typeof actions !== 'boolean';
  return (
    <header {...props} className={['page-header', className].filter(Boolean).join(' ')}>
      <Stack gap="sm">
        {breadcrumb?.length ? <Breadcrumb items={breadcrumb} /> : null}
        <Stack gap="xs">
          <Text as={headingLevel === 2 ? 'h2' : 'h1'} style="h3" fullWidth>{title}</Text>
          {subtitle && <Text style="body-2" tone="secondary">{subtitle}</Text>}
        </Stack>
        {(hasMeta || hasActions) && (
          <Inline className="page-header__row" justify="between" align="center" gap="md" stackBelow={768}>
            {hasMeta && <Inline gap="sm">{meta}</Inline>}
            {hasActions && <Inline className="page-header__actions" gap="sm" justify="end">{actions}</Inline>}
          </Inline>
        )}
      </Stack>
    </header>
  );
}
