import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import type { ReactNode } from 'react';
import { Divider } from '../Divider';
import { Text } from '../Text';
import './Footer.css';

export interface FooterProps {
  labels?: Partial<Labels['footer']>;
  variant?: 'default' | 'minimal';
  brandName?: string;
  brandDescription?: string;
  showBrand?: boolean;
  columns: ReactNode;
  legal: string;
  meta?: ReactNode;
  className?: string;
}

export function Footer({
  labels,
  variant = 'default',
  brandName,
  brandDescription,
  showBrand = true,
  columns,
  legal,
  meta,
  className,
}: FooterProps) {
  const copy = useLabels('footer', labels);
  return (
    <footer className={['footer', className].filter(Boolean).join(' ')} data-variant={variant} aria-label={copy.footer}>
      {variant === 'default' && <div className="footer__top">
        {showBrand && (brandName || brandDescription) && (
          <div className="footer__brand">
            {brandName && <Text as="p" style="subtitle-1" tone="default" fullWidth>{brandName}</Text>}
            {brandDescription && <Text as="p" style="body-2" tone="secondary" fullWidth>{brandDescription}</Text>}
          </div>
        )}
        <div className="footer__columns">{columns}</div>
      </div>}
      {variant === 'default' && <Divider className="footer__divider" />}
      <div className="footer__bottom">
        <Text as="p" style="caption" tone="secondary" fullWidth>{legal}</Text>
        {meta && <div className="footer__meta">{meta}</div>}
      </div>
    </footer>
  );
}
