import { warnLegacyLabels } from '../../localization/warnLegacyLabels';
import { useLabels, useLocale, type Labels } from '../../localization/MonoSchemesProvider';
import { Button } from '../Button';
import './Pagination.css';

export type PaginationItemState = 'default' | 'current' | 'ellipsis';

export interface PaginationItemProps {
  label?: string;
  state?: PaginationItemState;
  onClick?: () => void;
  ariaLabel?: string;
  labels?: Partial<Labels['pagination']>;
}

export function PaginationItem({ label = '1', state = 'default', onClick, ariaLabel, labels }: PaginationItemProps) {
  const copy = useLabels('pagination', labels);
  const locale = useLocale();
  const page = Number(label);
  if (state === 'ellipsis') {
    return <span className="pagination-item pagination-item--ellipsis" aria-hidden="true">…</span>;
  }

  return (
    <button
      className="pagination-item"
      type="button"
      data-state={state}
      aria-current={state === 'current' ? 'page' : undefined}
      aria-label={ariaLabel ?? (state === 'current' ? copy.current(page, locale, label) : copy.page(page, locale, label))}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export interface PaginationProps {
  labels?: Partial<Labels['pagination']>;
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showPrev?: boolean;
  showNext?: boolean;
  prevLabel?: string;
  nextLabel?: string;
  'aria-label'?: string;
  pagesAriaLabel?: string;
  /** @deprecated Use labels instead. */
  pageAriaLabel?: string;
  currentPageAriaLabel?: string;
}

function pageRange(start: number, end: number) {
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index);
}

function getPageItems(page: number, pageCount: number, siblingCount: number): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  const totalNumbersToShow = siblingCount * 2 + 5;
  if (pageCount <= totalNumbersToShow) return pageRange(1, pageCount);

  const firstSibling = Math.max(page - siblingCount, 1);
  const lastSibling = Math.min(page + siblingCount, pageCount);
  const showLeftEllipsis = firstSibling > 2;
  const showRightEllipsis = lastSibling < pageCount - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const visibleEnd = Math.min(3 + siblingCount * 2, pageCount - 1);
    return [...pageRange(1, visibleEnd), 'ellipsis-right', pageCount];
  }
  if (showLeftEllipsis && !showRightEllipsis) {
    const visibleStart = Math.max(pageCount - (2 + siblingCount * 2), 2);
    return [1, 'ellipsis-left', ...pageRange(visibleStart, pageCount)];
  }
  return [1, 'ellipsis-left', ...pageRange(firstSibling, lastSibling), 'ellipsis-right', pageCount];
}

export function Pagination({ labels,
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  showPrev = true,
  showNext = true,
  prevLabel,
  nextLabel,
  'aria-label': ariaLabel,
  pagesAriaLabel,
  pageAriaLabel,
  currentPageAriaLabel,
}: PaginationProps) {
  const copy = useLabels('pagination', labels);
  const locale = useLocale();
  const format = new Intl.NumberFormat(locale);
  warnLegacyLabels('Pagination', { pageAriaLabel });
  const safePageCount = Math.max(1, Math.floor(pageCount));
  const currentPage = Math.min(Math.max(1, Math.floor(page)), safePageCount);
  const safeSiblingCount = Math.max(0, Math.floor(siblingCount));
  const items = getPageItems(currentPage, safePageCount, safeSiblingCount);

  return (
    <nav className="pagination" aria-label={ariaLabel ?? copy.nav}>
      {showPrev ? (
        <Button
          variant="secondary"
          size="md"
          iconLeft="chevron-left"
          label={prevLabel ?? copy.previous}
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        />
      ) : <span className="pagination__spacer" aria-hidden="true" />}
      <div className="pagination-pages" role="group" aria-label={pagesAriaLabel ?? copy.pages}>
        {items.map((item, index) => item === 'ellipsis-left' || item === 'ellipsis-right'
          ? <PaginationItem key={item} state="ellipsis" />
          : (
            <PaginationItem
              key={String(item) + '-' + index}
              label={format.format(item)}
              state={item === currentPage ? 'current' : 'default'}
              ariaLabel={item === currentPage
                ? labels?.current?.(item, locale) ?? currentPageAriaLabel?.replace('{page}', String(item)) ?? copy.current(item, locale)
                : labels?.page?.(item, locale) ?? pageAriaLabel?.replace('{page}', String(item)) ?? copy.page(item, locale)}
              onClick={() => onPageChange(item)}
            />
          ))}
      </div>
      {showNext ? (
        <Button
          variant="secondary"
          size="md"
          iconRight="chevron-right"
          label={nextLabel ?? copy.next}
          disabled={currentPage === safePageCount}
          onClick={() => onPageChange(currentPage + 1)}
        />
      ) : <span className="pagination__spacer" aria-hidden="true" />}
    </nav>
  );
}
