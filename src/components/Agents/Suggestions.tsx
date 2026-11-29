import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Button } from '../Button';

export interface SuggestionsProps {
  labels?: Partial<Labels['suggestions']>;
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  inputValue?: string;
  busy?: boolean;
  className?: string;
}

export function Suggestions({ labels, suggestions, onSelect, inputValue = '', busy = false, className }: SuggestionsProps) {
  const copy = useLabels('suggestions', labels);
  if (busy || inputValue.trim() || suggestions.length === 0) return null;
  return (
    <div className={['agent-suggestions', className].filter(Boolean).join(' ')} role="group" aria-label={copy.group}>
      {suggestions.slice(0, 4).map((suggestion) => (
        <Button key={suggestion} variant="secondary" size="sm" label={suggestion} onClick={() => onSelect(suggestion)} />
      ))}
    </div>
  );
}
