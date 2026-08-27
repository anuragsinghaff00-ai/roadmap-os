import React, { useEffect } from 'react';
import { useStore } from '../store/useStore';
import backendRoadmap from '../data/backend-roadmap.json';
import { PhaseHeader } from '../components/PhaseHeader';
import { TopicCard } from '../components/TopicCard';
import { Clock, Play, CheckCircle2 } from 'lucide-react';

export const Roadmap: React.FC = () => {
  const roadmapId = backendRoadmap.roadmap_id;
  const progress = useStore((state) => state.progress);
  const setTopicStatus = useStore((state) => state.setTopicStatus);
  const watchedResources = useStore((state) => state.watchedResources);
  const toggleResourceWatched = useStore((state) => state.toggleResourceWatched);
  
  const phaseTimers = useStore((state) => state.phaseTimers);
  const tickPhaseTimer = useStore((state) => state.tickPhaseTimer);

  // Global 1-second interval loop for active phase timers
  useEffect(() => {
    const interval = setInterval(() => {
      backendRoadmap.phases.forEach((p) => {
        const key = `${roadmapId}_phase_${p.phase}`;
        if (phaseTimers[key]?.isRunning) {
          tickPhaseTimer(roadmapId, p.phase);
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phaseTimers, tickPhaseTimer, roadmapId]);

  const scrollToPhase = (phaseId: number) => {
    document.getElementById(`phase-${phaseId}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  const getPhaseNavMeta = (phaseNum: number) => {
    const key = `${roadmapId}_phase_${phaseNum}`;
    const timer = phaseTimers[key] || {
      allocatedMinutes: 120,
      elapsedSeconds: 0,
      isRunning: false,
    };

    const totalAllocatedSec = timer.allocatedMinutes * 60;
    const remainingSec = totalAllocatedSec - timer.elapsedSeconds;
    
    let timeLabel = '';
    if (remainingSec >= 0) {
      const minsLeft = Math.ceil(remainingSec / 60);
      const h = Math.floor(minsLeft / 60);
      const m = minsLeft % 60;
      timeLabel = h > 0 ? `${h}h ${m}m` : `${m}m`;
    } else {
      const overMins = Math.floor(Math.abs(remainingSec) / 60);
      timeLabel = `+${overMins}m`;
    }

    return {
      isRunning: timer.isRunning,
      timeLabel,
      isOvertime: remainingSec < 0,
    };
  };

  return (
    <div style={{ display: 'flex', gap: '36px', maxWidth: '1280px', margin: '0 auto' }}>
      
      {/* Left Sidebar: Phase Navigator with Timer Badges */}
      <div style={{ width: '220px', flexShrink: 0, position: 'sticky', top: '32px', height: 'max-content' }}>
        <h3 className="font-mono text-xs" style={{ color: 'var(--color-text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
          Navigator
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {backendRoadmap.phases.map((phase) => {
            const isComplete = phase.topics.every(
              (t) => progress[`${roadmapId}_${t.id}`]?.status === 'done'
            );
            const navMeta = getPhaseNavMeta(phase.phase);

            return (
              <div 
                key={phase.phase} 
                className={`phase-nav-card ${navMeta.isRunning ? 'running' : ''}`}
                onClick={() => scrollToPhase(phase.phase)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="phase-nav-name">
                    {isComplete && <CheckCircle2 size={12} style={{ color: 'var(--color-accent)', marginRight: '4px' }} />}
                    Phase {phase.phase}
                  </span>
                  
                  {navMeta.isRunning && (
                    <span className="phase-nav-live-pulse" title="Timer Active">
                      <Play size={10} fill="currentColor" />
                    </span>
                  )}
                </div>

                <div className="phase-nav-time-meta">
                  <Clock size={10} />
                  <span className={navMeta.isOvertime ? 'text-warn' : ''}>{navMeta.timeLabel} left</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content: Phases & Topics */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '54px' }}>
        {backendRoadmap.phases.map((phase) => {
          const doneCount = phase.topics.filter(
            (t) => progress[`${roadmapId}_${t.id}`]?.status === 'done'
          ).length;
          const isComplete = doneCount === phase.topics.length && phase.topics.length > 0;

          return (
            <div key={phase.phase} id={`phase-${phase.phase}`} style={{ scrollMarginTop: '32px' }}>
              <div style={{ marginBottom: '20px' }}>
                <PhaseHeader 
                  roadmapId={roadmapId}
                  phaseNumber={phase.phase} 
                  title={phase.title} 
                  isComplete={isComplete} 
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {phase.topics.map((topic) => (
                  <TopicCard 
                    key={topic.id}
                    topic={topic as any}
                    roadmapId={roadmapId}
                    status={progress[`${roadmapId}_${topic.id}`]?.status || 'not_started'}
                    watchedResources={watchedResources}
                    onStatusChange={(status) => setTopicStatus(roadmapId, topic.id, status)}
                    onToggleResource={(url) => toggleResourceWatched(roadmapId, topic.id, url)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
