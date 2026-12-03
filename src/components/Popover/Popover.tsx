import { cloneElement, useEffect, useId, useLayoutEffect, useRef, useState, type MouseEvent, type ReactElement, type ReactNode } from 'react';
import { Inline } from '../Inline';
import { Stack } from '../Stack';
import { Text } from '../Text';
import './Popover.css';

export type PopoverPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';

export interface PopoverProps {
  trigger: ReactElement;
  title?: string;
  children: ReactNode;
  actions?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: PopoverPlacement;
}

interface TriggerProps {
  id?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
  'aria-haspopup'?: 'dialog';
}

export function Popover({ trigger, title, children, actions, open: controlled, defaultOpen = false, onOpenChange, placement = 'bottom-start' }: PopoverProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const open = controlled ?? uncontrolled;
  const id = useId();
  const panelId = `${id}-panel`;
  const headerId = `${id}-title`;
  const button = trigger as ReactElement<TriggerProps>;
  const buttonId = button.props.id ?? `${id}-trigger`;
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function change(next: boolean) {
    if (controlled === undefined) setUncontrolled(next);
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!(event.target instanceof Node) || rootRef.current?.contains(event.target)) return;
      if (controlled === undefined) setUncontrolled(false);
      onOpenChange?.(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [controlled, onOpenChange, open]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    function position() {
      if (!panel) return;
      panel.style.setProperty('--popover-shift', '0px');
      const { left, right } = panel.getBoundingClientRect();
      const available = document.documentElement.clientWidth;
      const shift = Math.max(0, 16 - left) - Math.max(0, right - available + 16);
      panel.style.setProperty('--popover-shift', `${shift}px`);
    }
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
    };
  }, [open, placement]);

  return (
    <div className="popover" ref={rootRef} onKeyDown={event => {
      if (!open || event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      event.stopPropagation();
      change(false);
      document.getElementById(buttonId)?.focus();
    }}>
      {cloneElement(button, {
        id: buttonId,
        'aria-expanded': open,
        'aria-controls': open ? panelId : undefined,
        'aria-haspopup': 'dialog',
        onClick: event => {
          button.props.onClick?.(event);
          if (!event.defaultPrevented) change(!open);
        },
      })}
      {open && (
        <div className="popover__panel" id={panelId} ref={panelRef} role="dialog" aria-labelledby={title ? headerId : buttonId} data-placement={placement}>
          <Stack gap="sm">
            {title && <div id={headerId}><Text style="body-2">{title}</Text></div>}
            {children}
            {actions != null && <Inline gap="sm" justify="end">{actions}</Inline>}
          </Stack>
        </div>
      )}
    </div>
  );
}
