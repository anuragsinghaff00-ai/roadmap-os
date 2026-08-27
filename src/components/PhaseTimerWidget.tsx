import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Play, Pause, RotateCcw, Clock, Edit3, Check } from 'lucide-react';

interface PhaseTimerWidgetProps {
  roadmapId: string;
  phaseNumber: number;
}

export const PhaseTimerWidget: React.FC<PhaseTimerWidgetProps> = ({ roadmapId, phaseNumber }) => {
  const key = `${roadmapId}_phase_${phaseNumber}`;
  const timerState = useStore((state) => state.phaseTimers[key]) || {
    allocatedMinutes: 120,
    elapsedSeconds: 0,
    isRunning: false,
  };

  const startPhaseTimer = useStore((state) => state.startPhaseTimer);
  const pausePhaseTimer = useStore((state) => state.pausePhaseTimer);
  const resetPhaseTimer = useStore((state) => state.resetPhaseTimer);
  const setPhaseAllocation = useStore((state) => state.setPhaseAllocation);

  const [isEditingAllocation, setIsEditingAllocation] = useState(false);
  const [allocatedHoursInput, setAllocatedHoursInput] = useState(
    (timerState.allocatedMinutes / 60).toString()
  );

  const formatHHMMSS = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalAllocatedSec = timerState.allocatedMinutes * 60;
  const remainingSec = totalAllocatedSec - timerState.elapsedSeconds;
  const percentSpent = Math.min(
    100,
    Math.round((timerState.elapsedSeconds / (totalAllocatedSec || 1)) * 100)
  );

  const handleSaveAllocation = () => {
    const parsedHours = parseFloat(allocatedHoursInput);
    if (!isNaN(parsedHours) && parsedHours > 0) {
      setPhaseAllocation(roadmapId, phaseNumber, Math.round(parsedHours * 60));
    }
    setIsEditingAllocation(false);
  };

  const formatRemainingText = () => {
    if (remainingSec >= 0) {
      const minsLeft = Math.ceil(remainingSec / 60);
      const hrs = Math.floor(minsLeft / 60);
      const mins = minsLeft % 60;
      if (hrs > 0) return `${hrs}h ${mins}m left`;
      return `${mins}m left`;
    } else {
      const overMins = Math.floor(Math.abs(remainingSec) / 60);
      const hrs = Math.floor(overMins / 60);
      const mins = overMins % 60;
      return hrs > 0 ? `+${hrs}h ${mins}m over` : `+${mins}m over`;
    }
  };

  return (
    <div className={`phase-timer-card ${timerState.isRunning ? 'timer-running' : ''}`}>
      <div className="timer-top-row">
        {/* Left: Time Readout & Allocation */}
        <div className="timer-readout-container">
          <div className="timer-time-digital">
            {formatHHMMSS(timerState.elapsedSeconds)}
          </div>

          {!isEditingAllocation ? (
            <div className="timer-target-badge" onClick={() => setIsEditingAllocation(true)}>
              <Clock size={11} />
              <span>Target: {(timerState.allocatedMinutes / 60).toFixed(1)}h</span>
              <Edit3 size={10} className="edit-icon" />
            </div>
          ) : (
            <div className="timer-allocation-edit">
              <input
                type="number"
                step="0.5"
                min="0.5"
                value={allocatedHoursInput}
                onChange={(e) => setAllocatedHoursInput(e.target.value)}
                className="timer-input"
                autoFocus
              />
              <span className="unit">hrs</span>
              <button className="timer-save-btn" onClick={handleSaveAllocation}>
                <Check size={12} />
              </button>
            </div>
          )}
        </div>

        {/* Middle: Time Left Indicator */}
        <div className={`timer-remaining-pill ${remainingSec < 0 ? 'overtime' : ''}`}>
          <span>{formatRemainingText()}</span>
        </div>

        {/* Right: Controls (Start/Pause/Reset) */}
        <div className="timer-actions">
          {!timerState.isRunning ? (
            <button
              className="timer-btn play"
              onClick={() => startPhaseTimer(roadmapId, phaseNumber)}
              title="Start Phase Timer"
            >
              <Play size={14} fill="currentColor" />
              <span>Start</span>
            </button>
          ) : (
            <button
              className="timer-btn pause"
              onClick={() => pausePhaseTimer(roadmapId, phaseNumber)}
              title="Pause Phase Timer"
            >
              <Pause size={14} fill="currentColor" />
              <span>Pause</span>
            </button>
          )}

          <button
            className="timer-btn reset"
            onClick={() => resetPhaseTimer(roadmapId, phaseNumber)}
            title="Reset Timer"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="timer-progress-track">
        <div
          className={`timer-progress-fill ${remainingSec < 0 ? 'overtime' : ''}`}
          style={{ width: `${percentSpent}%` }}
        />
      </div>
    </div>
  );
};
