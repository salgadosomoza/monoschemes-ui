import { useLabels, type ThemeSwitcherLabels } from '../../localization/MonoSchemesProvider';
import { SegmentedControl } from '../SegmentedControl';
import { useTheme, type Theme } from './useTheme';

const defaultOptions: Theme[] = ['light', 'dark', 'system'];

export interface ThemeSwitcherProps {
  options?: Theme[];
  'aria-label'?: string;
  labels?: Partial<ThemeSwitcherLabels>;
}

export function ThemeSwitcher({ options = defaultOptions, 'aria-label': ariaLabel, labels }: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();
  const copy = useLabels('themeSwitcher', labels);
  return (
    <SegmentedControl
      size="sm"
      value={options.includes(theme) ? theme : ''}
      options={options.map(value => ({ value, label: copy[value] }))}
      onChange={value => {
        const selected = options.find(option => option === value);
        if (selected) setTheme(selected);
      }}
      aria-label={ariaLabel ?? copy.label}
    />
  );
}
