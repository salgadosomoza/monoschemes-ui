import { useLabels, type Labels } from '../../../localization/MonoSchemesProvider';
import './Banner.css';
import { Icon } from '../../Icon';

export interface BannerAction {
  label: string;
  onClick: () => void;
}

export interface BannerProps {
  labels?: Partial<Labels['banner']>;
  message: string;
  position?: 'top' | 'bottom';
  isVisible?: boolean;
  onClose?: () => void;
  action?: BannerAction;
}

export function Banner({
  labels,
  message,
  position = 'top',
  isVisible = false,
  onClose,
  action,
}: BannerProps) {
  const copy = useLabels('banner', labels);
  if (!isVisible) return null;

  return (
    <div className="banner" data-position={position} role="banner">
      <span className="banner-message">{message}</span>
      <div className="banner-actions">
        {action && (
          <button type="button" className="banner-action-btn" onClick={action.onClick}>
            {action.label}
          </button>
        )}
        {onClose && (
          <button type="button" className="banner-close" aria-label={copy.close} onClick={onClose}>
            <Icon name="x" size={24} />
          </button>
        )}
      </div>
    </div>
  );
}
