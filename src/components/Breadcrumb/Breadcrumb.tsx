import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Link } from '../Link';
import './Breadcrumb.css';
export interface BreadcrumbItem { label: string; href?: string }
export interface BreadcrumbProps { labels?: Partial<Labels['breadcrumb']>; items: BreadcrumbItem[] }
export function Breadcrumb({ labels, items }: BreadcrumbProps) {
  const copy = useLabels('breadcrumb', labels);
  return <nav className="breadcrumb" aria-label={copy.nav}><ol>{items.map((item, index) => {
    const current = index === items.length - 1;
    return <li key={index}>{current
      ? <span aria-current="page" className="breadcrumb__current">{item.label}</span>
      : <Link type="default" size="small" label={item.label} href={item.href} />}
      {!current && <span className="breadcrumb__separator" aria-hidden="true">/</span>}
    </li>;
  })}</ol></nav>;
}
