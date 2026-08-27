import React from 'react';
import { PhaseTimerWidget } from './PhaseTimerWidget';

interface PhaseHeaderProps {
  roadmapId?: string;
  phaseNumber: number;
  title: string;
  isComplete?: boolean;
}

export const PhaseHeader: React.FC<PhaseHeaderProps> = ({
  roadmapId = 'backend-v1',
  phaseNumber,
  title,
  isComplete
}) => {
  return (
    <div className="phase-header-wrapper">
      <div className="phase-header">
        <span className="prompt-path" style={{ color: isComplete ? 'var(--color-accent)' : 'var(--color-signal)' }}>
          ~/roadmap/phase-{phaseNumber}
        </span>
        <span className="prompt-symbol"> $ </span>
        <span className="phase-title">{title}</span>
        {isComplete ? (
          <span className="cursor" style={{ animation: 'none', marginLeft: '6px' }}>?</span>
        ) : (
          <span className="cursor">¦</span>
        )}
      </div>

      <PhaseTimerWidget roadmapId={roadmapId} phaseNumber={phaseNumber} />
    </div>
  );
};
