import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { useRef, useEffect, useId, useState } from 'react';
import '../../styles/selection-controls.css';

export type FormCheckboxType = 'label' | 'icon';
export type FormCheckboxStatus = 'inactive' | 'active' | 'indeterminate' | 'indeterminated';

export interface FormCheckboxProps {
  labels?: Partial<Labels['selection']>;
  /** Shows a text label or icon slot alongside the control. */
  type?: FormCheckboxType;
  /** Legacy controlled state. Use checked for active/inactive. Use indeterminate for a mixed state. */
  status?: FormCheckboxStatus;
  /** Controlled checked state. Takes precedence over status. */
  checked?: boolean;
  /** Initial checked state when uncontrolled. */
  defaultChecked?: boolean;
  /** Accessible name; also rendered as text when type="label". */
  label?: string;
  /** Callback fired on change. Pair it with checked for controlled behavior. */
  onChange?: (checked: boolean) => void;
  /** Renders the checkbox in a disabled state. */
  disabled?: boolean;
  error?: boolean;
}

// Library builds preserve NODE_ENV for the consuming app's bundler.
declare const process: { env: { NODE_ENV?: string } } | undefined;
let warnedAboutStatus = false;
let warnedAboutBinaryStatus = false;

export function FormCheckbox({ labels,
  type = 'label',
  status: controlledStatus,
  checked: controlledChecked,
  defaultChecked = false,
  label: labelOverride,
  onChange,
  disabled = false,
  error = false,
}: FormCheckboxProps) {
  const copy = useLabels('selection', labels);
  const label = labelOverride ?? copy.label;
  // useId for the input — used only for aria, NOT on <label htmlFor> to avoid
  // the double-click bug (input inside label + htmlFor = two click events).
  const id = useId();
  const isControlled = controlledChecked !== undefined || controlledStatus !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const booleanStatus = (controlledChecked ?? internalChecked) ? 'active' : 'inactive';
  const selection = controlledChecked === undefined ? controlledStatus ?? booleanStatus : booleanStatus;
  const status = selection === 'indeterminated' ? 'indeterminate' : selection;

  if (controlledStatus === 'indeterminated' && !warnedAboutStatus && (
    import.meta.env?.DEV ||
    (typeof process !== 'undefined' && process.env.NODE_ENV === 'development')
  )) {
    warnedAboutStatus = true;
    // eslint-disable-next-line no-console
    console.warn('Checkbox status "indeterminated" is deprecated. Use "indeterminate".');
  }

  if ((controlledStatus === 'active' || controlledStatus === 'inactive') && !warnedAboutBinaryStatus && (
    import.meta.env?.DEV ||
    (typeof process !== 'undefined' && process.env.NODE_ENV === 'development')
  )) {
    warnedAboutBinaryStatus = true;
    // eslint-disable-next-line no-console
    console.warn('Checkbox status "active" and "inactive" are deprecated. Use checked.');
  }

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = status === 'indeterminate';
    }
  }, [status]);

  function handleChange(checked: boolean) {
    if (!isControlled) setInternalChecked(checked);
    if (isControlled && status === 'indeterminate' && inputRef.current) inputRef.current.indeterminate = true;
    onChange?.(checked);
  }

  return (
    // No htmlFor — input is a child so implicit association applies.
    // Using htmlFor + child input causes double-firing in browsers.
    <label
      className="form-checkbox form-selection"
      data-type={type}
      data-status={status}
      data-disabled={disabled || undefined}
      data-error={error || undefined}
    >
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        className="form-checkbox-input form-selection__input"
        aria-label={type === 'icon' ? label : undefined}
        checked={status === 'active'}
        disabled={disabled}
        aria-invalid={error || undefined}
        onChange={(e) => handleChange(e.target.checked)}
      />
      <span className="form-checkbox-icon form-selection__shape" aria-hidden="true">
        {status === 'active' && <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7.5 5.5 10.5 11.5 4.5" stroke="currentColor" strokeWidth={2} strokeLinecap="square" strokeLinejoin="miter" /></svg>}
      </span>
      {type === 'label' && (
        <span className="form-checkbox-label form-selection__label">{label}</span>
      )}
    </label>
  );
}
