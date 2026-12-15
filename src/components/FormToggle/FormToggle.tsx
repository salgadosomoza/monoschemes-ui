import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { useId, useState } from 'react';
import '../../styles/selection-controls.css';

export type FormToggleType = 'label' | 'icon';
export type FormToggleStatus = 'inactive' | 'active';

export interface FormToggleProps {
  labels?: Partial<Labels['selection']>;
  /** Shows a text label or icon slot alongside the control. */
  type?: FormToggleType;
  /** @deprecated Use checked. */
  status?: FormToggleStatus;
  /** Controlled active state. Takes precedence over status. */
  checked?: boolean;
  /** Initial active state when uncontrolled. */
  defaultChecked?: boolean;
  /** Accessible name; also rendered as text when type="label". */
  label?: string;
  /** Callback fired on change. Pair it with checked for controlled behavior. */
  onChange?: (active: boolean) => void;
  /** Renders the toggle in a disabled state. */
  disabled?: boolean;
  error?: boolean;
  'aria-describedby'?: string;
}

// Library builds preserve NODE_ENV for the consuming app's bundler.
declare const process: { env: { NODE_ENV?: string } } | undefined;
let warnedAboutStatus = false;

export function FormToggle({ labels,
  type = 'label',
  status: controlledStatus,
  checked: controlledChecked,
  defaultChecked = false,
  label: labelOverride,
  onChange,
  disabled = false,
  error = false,
  'aria-describedby': describedBy,
}: FormToggleProps) {
  const copy = useLabels('selection', labels);
  const label = labelOverride ?? copy.label;
  // No htmlFor on <label> — input is a child so implicit association applies.
  // Using htmlFor + child input causes double-firing in browsers.
  const id = useId();
  const isControlled = controlledChecked !== undefined || controlledStatus !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isActive = controlledChecked ?? (controlledStatus === undefined ? internalChecked : controlledStatus === 'active');
  const status = isActive ? 'active' : 'inactive';

  if (controlledStatus !== undefined && !warnedAboutStatus && (
    import.meta.env?.DEV ||
    (typeof process !== 'undefined' && process.env.NODE_ENV === 'development')
  )) {
    warnedAboutStatus = true;
    // eslint-disable-next-line no-console
    console.warn('Toggle status is deprecated. Use checked.');
  }

  function handleChange(checked: boolean) {
    if (!isControlled) setInternalChecked(checked);
    onChange?.(checked);
  }

  return (
    <label
      className="form-toggle form-selection"
      data-type={type}
      data-status={status}
      data-disabled={disabled || undefined}
      data-error={error || undefined}
    >
      <input
        id={id}
        type="checkbox"
        className="form-toggle-input form-selection__input"
        aria-label={type === 'icon' ? label : undefined}
        aria-describedby={describedBy}
        checked={isActive}
        disabled={disabled}
        aria-invalid={error || undefined}
        onChange={(e) => handleChange(e.target.checked)}
      />
      <span className="form-toggle-track form-selection__shape" aria-hidden="true">
        <span className="form-toggle-thumb" />
      </span>
      {type === 'label' && (
        <span className="form-toggle-label form-selection__label">{label}</span>
      )}
    </label>
  );
}
