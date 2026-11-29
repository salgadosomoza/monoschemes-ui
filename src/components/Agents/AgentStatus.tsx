import { useLabels, type Labels } from '../../localization/MonoSchemesProvider';
import { Button } from '../Button';
import { Kbd } from '../Kbd';
import { AgentMark } from './AgentMark';

export type AgentStatusState = 'thinking' | 'tool' | 'approval' | 'streaming' | 'stopped' | 'error';

export interface AgentStatusProps {
  labels?: Partial<Labels['agentStatus']>;
  state: AgentStatusState;
  label?: string;
  onStop?: () => void;
  className?: string;
}

export function AgentStatus({ labels, state, label, onStop, className }: AgentStatusProps) {
  const copy = useLabels('agentStatus', labels);
  const isWorking = state === 'thinking' || state === 'tool' || state === 'streaming';
  const markState = state === 'streaming' ? 'speaking' : state === 'thinking' || state === 'tool' ? 'thinking' : 'idle';
  const visibleLabel = label ?? copy[state];

  return (
    <div
      className={['agent-status', className].filter(Boolean).join(' ')}
      data-state={state}
      role="group"
      aria-label={copy.group}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isWorking) {
          event.preventDefault();
          onStop?.();
        }
      }}
    >
      <AgentMark state={markState} />
      <span className="agent-status__label" aria-hidden="true">{visibleLabel}</span>
      <span className="agent-status__announcement" role="status" aria-live="polite">{copy[state]}</span>
      {isWorking && onStop && (
        <div className="agent-status__stop">
          <Button variant="tertiary" size="sm" label={copy.stop} onClick={onStop} />
          <Kbd size="sm">Esc</Kbd>
        </div>
      )}
    </div>
  );
}
