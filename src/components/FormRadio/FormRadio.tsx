import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { useId, useState, createContext, useContext } from 'react';
import '../../styles/selection-controls.css';

export type FormRadioType = 'label' | 'icon';
export type FormRadioStatus = 'inactive' | 'active';

// ─── RadioGroup context ──────────────────────────────

interface RadioGroupContextValue {
  selected: string;
  onSelect: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  /** Currently selected value (controlled). */
  value?: string;
  /** Default selected value (uncontrolled). */
  defaultValue?: string;
  /** Callback fired when selection changes. */
  onChange?: (value: string) => void;
  children: React.ReactNode;
}

export function RadioGroup({ value: controlledValue, defaultValue = '', onChange, children }: RadioGroupProps) {
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = isControlled ? controlledValue : internalValue;

  function onSelect(val: string) {
    if (!isControlled) setInternalValue(val);
    onChange?.(val);
  }

  return (
    <RadioGroupContext.Provider value={{ selected, onSelect }}>
      <div className="form-radio-group" role="radiogroup">
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

// ─── FormRadio ───────────────────────────────────────

export interface FormRadioProps {
  labels?: Partial<Labels['selection']>;
  /** Shows a text label or icon slot alongside the control. */
  type?: FormRadioType;
  /** Controlled status (ignored when inside a RadioGroup). */
  status?: FormRadioStatus;
  /** Accessible name; also rendered as text when type="label". */
  label?: string;
  /** Value for this radio option (required inside RadioGroup). */
  value?: string;
  /** Callback fired on change. Providing this makes the component controlled. */
  onChange?: (value: string) => void;
  /** Renders the radio in a disabled state. */
  disabled?: boolean;
  error?: boolean;
}

export function FormRadio({ labels,
  type = 'label',
  status: controlledStatus,
  label: labelOverride,
  value = '',
  onChange,
  disabled = false,
  error = false,
}: FormRadioProps) {
  const copy = useLabels('selection', labels);
  const label = labelOverride ?? copy.label;
  const id = useId();
  const group = useContext(RadioGroupContext);

  // Inside RadioGroup: derive status from group state
  const isActive = group ? group.selected === value : controlledStatus === 'active';

  // Standalone uncontrolled
  const isControlled = group !== null || controlledStatus !== undefined;
  const [internalActive, setInternalActive] = useState(false);
  const active = isControlled ? isActive : internalActive;

  function handleChange() {
    if (group) {
      group.onSelect(value);
    } else if (!isControlled) {
      setInternalActive(true);
    }
    onChange?.(value);
  }

  const status: FormRadioStatus = active ? 'active' : 'inactive';

  return (
    <label
      className="form-radio form-selection"
      data-type={type}
      data-status={status}
      data-disabled={disabled || undefined}
      data-error={error || undefined}
      htmlFor={id}
    >
      <input
        id={id}
        type="radio"
        className="form-radio-input form-selection__input"
        aria-label={type === 'icon' ? label : undefined}
        checked={active}
        value={value}
        disabled={disabled}
        aria-invalid={error || undefined}
        onChange={handleChange}
      />
      <span className="form-radio-icon form-selection__shape" aria-hidden="true" />
      {type === 'label' && (
        <span className="form-radio-label form-selection__label">{label}</span>
      )}
    </label>
  );
}
