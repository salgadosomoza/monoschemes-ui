import { Text } from '../Text/Text';
import './Stat.css';

export type StatSize = 'md' | 'sm';
export type StatTone = 'default' | 'muted';

export interface StatProps {
  label: string;
  value: string;
  unit?: string;
  tone?: StatTone;
  size?: StatSize;
}

export function Stat({ label, value, unit, tone = 'default', size = 'md' }: StatProps) {
  const textTone = tone === 'muted' ? 'muted' : 'strong';

  return (
    <div className="stat" data-tone={tone} data-size={size}>
      <Text className="stat__label" style="caption" tone={textTone}>{label}</Text>
      <div className="stat__value-row">
        <Text as="span" className="stat__value" style={size === 'sm' ? 'h4' : 'h3'} tone={textTone}>{value}</Text>
        {unit ? <Text className="stat__unit" style="caption" tone="muted">{unit}</Text> : null}
      </div>
    </div>
  );
}
