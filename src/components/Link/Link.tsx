import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import type { ReactNode } from 'react';
import { Text } from '../Text/Text';
import type { TextStyle } from '../Text/Text';
import { Icon } from '../Icon';
import './Link.css';

export type LinkType = 'default' | 'icon';
export type LinkSize = 'small' | 'medium' | 'large';

export interface LinkProps {
  labels?: Partial<Labels['action']>;
  /** Shows an icon after the label when type="icon". */
  type?: LinkType;
  /** Controls font size. */
  size?: LinkSize;
  /** Text label displayed inside the link. */
  label?: string;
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

const SIZE_TO_TEXT_STYLE: Record<LinkSize, TextStyle> = {
  small:  'caption',
  medium: 'body-2',
  large:  'body-1',
};

export function Link({ labels,
  type = 'default',
  size = 'medium',
  label: labelOverride,
  href,
  download,
  icon,
  onClick,
  target = '_self',
}: LinkProps) {
  const copy = useLabels('action', labels);
  const label = labelOverride ?? copy.link;
  return (
    <a
      className="link"
      data-type={type}
      data-size={size}
      href={href}
      download={download}
      onClick={onClick}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
    >
      <Text className="link__label" style={SIZE_TO_TEXT_STYLE[size]} as="span">
        {label}
      </Text>
      {type === 'icon' && (icon ?? <Icon name="download" size={16} />)}
    </a>
  );
}
