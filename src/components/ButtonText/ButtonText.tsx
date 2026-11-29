import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Button } from '../Button';
import type { CSSProperties } from 'react';

export type ButtonTextState = 'default' | 'disabled';

/** @deprecated Use `Button` with `variant="link"`. */
export interface ButtonTextProps {
  labels?: Partial<Labels['action']>;
  state?: ButtonTextState;
  label?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

/** @deprecated Use `Button` with `variant="link"`. */
export function ButtonText({ labels, state = 'default', label: labelOverride, style, onClick }: ButtonTextProps) {
  const copy = useLabels('action', labels);
  const label = labelOverride ?? copy.button;
  return <Button variant="link" label={label} disabled={state === 'disabled'} style={style} onClick={onClick} />;
}
