import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Icon } from '../Icon';
import { Kbd } from '../Kbd';
import './SearchTrigger.css';

export interface SearchTriggerProps {
  labels?: Partial<Labels['searchTrigger']>;
  size?: 'md' | 'lg';
  placeholder?: string;
  shortcut?: string;
  showShortcut?: boolean;
  onClick: () => void;
}

export function SearchTrigger({
  labels,
  size = 'md',
  placeholder: placeholderOverride,
  shortcut = '/',
  showShortcut = true,
  onClick,
}: SearchTriggerProps) {
  const copy = useLabels('searchTrigger', labels);
  const placeholder = placeholderOverride ?? copy.placeholder;
  return (
    <button className="search-trigger" data-size={size} type="button" aria-label={placeholder} onClick={onClick}>
      <Icon className="search-trigger__icon" name="search" size={24} />
      <span className="search-trigger__placeholder">{placeholder}</span>
      {showShortcut && <Kbd size={size === 'lg' ? 'md' : 'sm'}>{shortcut}</Kbd>}
    </button>
  );
}
