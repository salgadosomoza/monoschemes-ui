import { useEffect, useId, useRef, useState } from 'react';
import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Button } from '../Button';
import { FormInput } from '../FormInput';
import { Inline } from '../Inline';
import { Stack } from '../Stack';
import { Text } from '../Text';
import './ConfirmDialog.css';

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  confirmText?: string;
  onConfirm: () => void | Promise<void>;
  labels?: Partial<Labels['confirmDialog']>;
}

export function ConfirmDialog({ open, ...props }: ConfirmDialogProps) {
  return open ? <ConfirmDialogContent {...props} /> : null;
}

function ConfirmDialogContent({ onOpenChange, title, description, confirmLabel, cancelLabel, confirmText, onConfirm, labels }: Omit<ConfirmDialogProps, 'open'>) {
  const copy = useLabels('confirmDialog', labels);
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const mounted = useRef(false);
  const running = useRef(false);
  const [enteredText, setEnteredText] = useState('');
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const awaitingText = confirmText !== undefined && enteredText !== confirmText;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    mounted.current = true;
    dialog.showModal();
    cancelRef.current?.focus();
    return () => {
      mounted.current = false;
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  function dismiss() {
    onOpenChange(false);
  }

  async function confirm() {
    if (awaitingText || running.current) return;
    running.current = true;
    setFailed(false);
    try {
      const result = onConfirm();
      if (result !== undefined) {
        setLoading(true);
        await result;
      }
    } catch {
      if (mounted.current) setFailed(true);
      return;
    } finally {
      running.current = false;
      if (mounted.current) setLoading(false);
    }
    if (mounted.current) dismiss();
  }

  return (
    <dialog
      className="confirm-dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={event => {
        event.preventDefault();
        dismiss();
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dismiss();
      }}
    >
      <Stack gap="md">
        <div id={titleId}><Text as="h2" style="h5">{title}</Text></div>
        <div id={descriptionId}><Text style="body-2">{description}</Text></div>
        {confirmText !== undefined && (
          <FormInput label={copy.typeToConfirm(confirmText)} value={enteredText} onChange={setEnteredText} disabled={loading} />
        )}
        {failed && <div role="alert"><Text style="body-2" tone="error">{copy.error}</Text></div>}
        <Inline gap="sm" justify="end">
          <Button ref={cancelRef} label={cancelLabel ?? copy.cancel} variant="secondary" size="sm" onClick={dismiss} />
          <Button label={confirmLabel} variant="danger" size="sm" disabled={awaitingText} loading={loading} onClick={() => void confirm()} />
        </Inline>
      </Stack>
    </dialog>
  );
}
