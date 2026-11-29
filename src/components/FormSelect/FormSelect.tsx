import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { useId, useRef, useState, useEffect } from 'react';
import './FormSelect.css';
import { Icon } from '../Icon';
import { usePresence } from '../../utils/usePresence';

export interface FormSelectOption {
  value: string;
  label: string;
}

export interface FormSelectProps {
  labels?: Partial<Labels['formSelect']>;
  /** List of options. */
  options?: FormSelectOption[];
  /** Controlled selected value. */
  value?: string;
  /** Placeholder shown when no value is selected. */
  placeholder?: string;
  /** Callback fired when selection changes. */
  onChange?: (value: string) => void;
  /** Renders the select in a disabled state. */
  disabled?: boolean;
  /** Field label shown above the select. */
  label?: string;
  /** Native form field name; submitted through a hidden input. */
  name?: string;
  /** ID for the visible trigger and its label. */
  id?: string;
  /** Renders the select in an error state. */
  error?: boolean;
  /** Helper text shown below the select. */
  helperText?: string;
}

export function FormSelect({
  labels,
  options = [],
  value: controlledValue,
  placeholder: placeholderOverride,
  onChange,
  disabled = false,
  label,
  name,
  id: providedId,
  error = false,
  helperText,
}: FormSelectProps) {
  const copy = useLabels('formSelect', labels);
  const placeholder = placeholderOverride ?? copy.placeholder;
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState<string>('');
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLUListElement>(null);
  const presence = usePresence(isOpen, 120);

  const value = isControlled ? controlledValue : internalValue;
  const selectedOption = options.find((o) => o.value === value);
  const displayLabel = selectedOption?.label ?? '';

  useEffect(() => { dropdownRef.current?.toggleAttribute('inert', !isOpen); }, [isOpen, presence.mounted]);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    function handleOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  function handleToggle() {
    if (!disabled) setIsOpen((prev) => !prev);
  }

  function handleSelect(option: FormSelectOption) {
    if (!isControlled) setInternalValue(option.value);
    onChange?.(option.value);
    setIsOpen(false);
  }

  return (
    <div className="form-select" data-error={error || undefined} ref={rootRef}>
      {label && (
        <label className="form-select-label" htmlFor={id}>
          {label}
        </label>
      )}

      {name && <input type="hidden" name={name} value={value ?? ''} disabled={disabled} />}

      <button
        id={id}
        type="button"
        className="form-select-trigger"
        data-open={isOpen || undefined}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        disabled={disabled}
        onClick={handleToggle}
      >
        <span className={['form-select-value', !selectedOption ? 'form-select-value--placeholder' : ''].filter(Boolean).join(' ')}>
          {displayLabel || placeholder}
        </span>
        <Icon className="form-select-chevron" name="chevron-down" size={20} />
      </button>

      {presence.mounted && (
        <ul ref={dropdownRef} className="form-select-dropdown" data-state={presence.state} aria-hidden={!isOpen || undefined} onTransitionEnd={presence.onTransitionEnd} role="listbox" aria-label={label}>
          {options.map((option) => (
            <li
              key={option.value}
              className="form-select-option"
              role="option"
              aria-selected={option.value === value}
              data-selected={option.value === value || undefined}
              onMouseDown={() => handleSelect(option)}
            >
              {option.label}
            </li>
          ))}
          {options.length === 0 && (
            <li className="form-select-option form-select-option--empty">{copy.noOptions}</li>
          )}
        </ul>
      )}

      {helperText && (
        <span className={['form-select-helper', error ? 'form-select-helper--error' : ''].filter(Boolean).join(' ')}>
          {helperText}
        </span>
      )}
    </div>
  );
}
