import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import type { ReactNode } from 'react';
import { Text } from '../Text/Text';
import type { TextStyle } from '../Text/Text';
import { Icon } from '../Icon';
import './Link.css';

export type LinkType = 'default' | 'icon';
/** @deprecated Use sm, md, or lg. */
export type LegacyLinkSize = 'small' | 'medium' | 'large';
export type LinkSize = 'sm' | 'md' | 'lg' | LegacyLinkSize;

export interface LinkProps {
  labels?: Partial<Labels['action']>;
  /** Shows an icon after the label when type="icon". */
  type?: LinkType;
  /** Controls font size. Defaults to md. The long size names are deprecated. */
  size?: LinkSize;
  /** Text label displayed inside the link. */
  label?: string;
  /** Link content. Takes precedence over label. */
  children?: ReactNode;
  /** URL the link points to. */
  href?: string;
  /** Download a same-origin resource, optionally with a suggested filename. */
  download?: boolean | string;
  /** Icon rendered after the label when type="icon". */
  icon?: ReactNode;
  /** Callback fired when the link is clicked. */
  onClick?: () => void;
  /** Whether the link opens in a new tab. */
  target?: '_blank' | '_self';
}

const LEGACY_SIZE: Record<LinkSize, LegacyLinkSize> = {
  sm: 'small', md: 'medium', lg: 'large', small: 'small', medium: 'medium', large: 'large',
};

// Library builds preserve NODE_ENV for the consuming app's bundler.
declare const process: { env: { NODE_ENV?: string } } | undefined;
const warnedSizes = new Set<LinkSize>();

const SIZE_TO_TEXT_STYLE: Record<LegacyLinkSize, TextStyle> = {
  small:  'caption',
  medium: 'body-2',
  large:  'body-1',
};

export function Link({ labels,
  type = 'default',
  size = 'md',
  children,
  label: labelOverride,
  href,
  download,
  icon,
  onClick,
  target = '_self',
}: LinkProps) {
  const copy = useLabels('action', labels);
  const layoutSize = LEGACY_SIZE[size];
  if (size === layoutSize && !warnedSizes.has(size) && (
    import.meta.env?.DEV ||
    (typeof process !== 'undefined' && process.env.NODE_ENV === 'development')
  )) {
    warnedSizes.add(size);
    // eslint-disable-next-line no-console
    console.warn('Link sizes "small", "medium", and "large" are deprecated. Use "sm", "md", or "lg".');
  }
  const label = children === undefined ? labelOverride ?? copy.link : children;
  return (
    <a
      className="link"
      data-type={type}
      data-size={layoutSize}
      href={href}
      download={download}
      onClick={onClick}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
    >
      <Text className="link__label" style={SIZE_TO_TEXT_STYLE[layoutSize]} as="span">
        {label}
      </Text>
      {type === 'icon' && (icon ?? <Icon name="download" size={16} />)}
    </a>
  );
}
