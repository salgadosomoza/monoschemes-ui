import './Badge.css';

export interface BadgeProps {
  count?: number;
  max?: number;
  dot?: boolean;
  label: string;
}

export function Badge({ count, max = 99, dot = false, label }: BadgeProps) {
  if (count === 0 || (!dot && count === undefined)) return null;

  return (
    <span className="badge" data-dot={dot || undefined}>
      <span className="badge__label">{label}</span>
      {!dot && count !== undefined && <span aria-hidden="true">{count > max ? `${max}+` : count}</span>}
    </span>
  );
}
