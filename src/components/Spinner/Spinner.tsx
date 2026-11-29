import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import type { HTMLAttributes } from 'react';
import './Spinner.css';
export type SpinnerType='squares'|'grid'|'outline';
export type SpinnerSize='default'|'small';
export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>,'children'> { labels?: Partial<Labels['spinner']>; type?:SpinnerType; size?:SpinnerSize; showLabel?:boolean }
export function Spinner({ labels,type='grid',size='default',showLabel=true,className,...props}:SpinnerProps) {
  const copy = useLabels('spinner', labels);
  const count=type==='squares'?3:4;
  return <span {...props} className={['spinner',showLabel&&size==='default'?'spinner--with-label':'',className].filter(Boolean).join(' ')} data-type={type} data-size={size} role="status" aria-label={copy.loading}>
    <span className="spinner__shape" aria-hidden="true">{Array.from({length:count},(_,i)=><i key={i} />)}</span>
    {size==='default'&&showLabel&&<span className="spinner__label">{copy.visible}</span>}
  </span>;
}
