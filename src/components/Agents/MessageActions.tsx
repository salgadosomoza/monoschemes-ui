import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';

export type MessageRole = 'agent' | 'user';

export interface MessageActionsProps {
  labels?: Partial<Labels['messageActions']>;
  role?: MessageRole;
  onCopy?: () => void;
  onRetry?: () => void;
  onGoodResponse?: () => void;
  onBadResponse?: () => void;
  onEdit?: () => void;
  className?: string;
}

export function MessageActions({ labels, role = 'agent', onCopy, onRetry, onGoodResponse, onBadResponse, onEdit, className }: MessageActionsProps) {
  const copy = useLabels('messageActions', labels);
  const actions = role === 'agent'
    ? [
      { name: 'copy', label: copy.copyAnswer, onClick: onCopy },
      { name: 'refresh', label: copy.retry, onClick: onRetry },
      { name: 'thumb-up', label: copy.good, onClick: onGoodResponse },
      { name: 'thumb-down', label: copy.bad, onClick: onBadResponse },
    ] as const
    : [
      { name: 'pencil', label: copy.edit, onClick: onEdit },
      { name: 'copy', label: copy.copyMessage, onClick: onCopy },
    ] as const;

  const availableActions = actions.filter((action) => action.onClick);
  if (availableActions.length === 0) return null;

  return (
    <div className={['message-actions', className].filter(Boolean).join(' ')} data-role={role}>
      {availableActions.map((action) => (
        <Tooltip key={action.name} content={action.label}>
          <Button
            variant="tertiary"
            size="sm"
            iconOnly
            label={action.label}
            iconLeft={action.name}
            onClick={action.onClick}
          />
        </Tooltip>
      ))}
    </div>
  );
}
