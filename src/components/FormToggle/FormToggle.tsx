import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { useId, useState } from 'react';
import '../../styles/selection-controls.css';

export type FormToggleType = 'label' | 'icon';
export type FormToggleStatus = 'inactive' | 'active';

export interface FormToggleProps {
  labels?: Partial<Labels['selection']>;
  /** Shows a text label or icon slot alongside the control. */
  type?: FormToggleType;
  /** Controlled active state. */
  status?: FormToggleStatus;
  /** Accessible name; also rendered as text when type="label". */
  label?: string;
  /** Callback fired on change. Providing this makes the component controlled. */
  onChange?: (active: boolean) => void;
  /** Renders the toggle in a disabled state. */
  disabled?: boolean;
  error?: boolean;
  'aria-describedby'?: string;
}

export function FormToggle({ labels,
  type = 'label',
  status: controlledStatus,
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
  const isControlled = controlledStatus !== undefined;
  const [internalStatus, setInternalStatus] = useState<FormToggleStatus>('inactive');
  const status = isControlled ? controlledStatus : internalStatus;
  const isActive = status === 'active';

  function handleChange(checked: boolean) {
    if (!isControlled) {
      const next: FormToggleStatus = checked ? 'active' : 'inactive';
      setInternalStatus(next);
    }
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
