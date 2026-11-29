import { Text } from '../Text';
import { RatingStar } from './RatingStar';
import './Rating.css';
import { useLabels, useLocale, type RatingLabels } from '../../localization/MonoSchemesProvider';

export type RatingType = 'stars' | 'compact';
export type RatingSize = 'md' | 'sm';

export interface RatingProps {
  /** Score from zero to five. Displayed to the nearest half star. */
  value: number;
  /** Optional number of reviews. */
  count?: number;
  type?: RatingType;
  size?: RatingSize;
  showValue?: boolean;
  showCount?: boolean;
  labels?: Partial<RatingLabels>;
}

function clampRating(value: number) {
  return Number.isFinite(value) ? Math.min(5, Math.max(0, value)) : 0;
}

export function normalizeRating(value: number) {
  return Math.round(clampRating(value) * 2) / 2;
}

function getStarValue(rating: number, index: number) {
  const remaining = rating - index;
  if (remaining >= 1) return 'full' as const;
  if (remaining >= 0.5) return 'half' as const;
  return 'empty' as const;
}

export function Rating({ value, count, type = 'stars', size = 'md', showValue = true, showCount = true, labels }: RatingProps) {
  const rating = normalizeRating(value);
  const locale = useLocale();
  const copy = useLabels('rating', labels);
  const score = type === 'compact' ? clampRating(value) : rating;
  const displayValue = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(score);
  const countText = count === undefined ? undefined : new Intl.NumberFormat(locale).format(count);
  const accessibleName = copy.summary(displayValue, countText);

  return (
    <div className="rating" data-type={type} data-size={size} role="img" aria-label={accessibleName}>
      <span className="rating__stars">
        {Array.from({ length: type === 'compact' ? 1 : 5 }, (_, index) => (
          <RatingStar key={index} value={type === 'compact' ? (rating > 0 ? 'full' : 'empty') : getStarValue(rating, index)} size={size === 'md' ? 20 : 16} />
        ))}
      </span>
      {showValue && <Text className="rating__value" style={size === 'md' ? 'subtitle-2' : 'caption'} as="span">{displayValue}</Text>}
      {showCount && countText !== undefined && (
        <Text className="rating__count" style={size === 'md' ? 'body-2' : 'caption'} tone="muted" as="span">
          {type === 'compact' ? `· ${copy.count(countText)}` : `(${countText})`}
        </Text>
      )}
    </div>
  );
}
