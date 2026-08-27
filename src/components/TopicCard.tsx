import React, { useState } from 'react';
import type { Topic, TopicStatus } from '../types';
import { ResourcePill } from './ResourcePill';
import { GapBadge } from './GapBadge';
import { CustomCheckbox } from './CustomCheckbox';

interface TopicCardProps {
  topic: Topic;
  status: TopicStatus;
  roadmapId: string;
  watchedResources: Record<string, boolean>;
  onStatusChange: (status: TopicStatus) => void;
  onToggleResource: (resourceUrl: string) => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  status,
  roadmapId,
  watchedResources,
  onStatusChange,
  onToggleResource
}) => {
  const isDone = status === 'done';
  const isInProgress = status === 'in_progress';
  const isSkipped = status === 'skipped';

  let statusLabel = 'Not Started';
  if (isDone) statusLabel = 'Done';
  if (isInProgress) statusLabel = 'In Progress';
  if (isSkipped) statusLabel = 'Skipped';

  const handleCheckboxClick = () => {
    if (isDone) {
      onStatusChange('not_started');
    } else {
      onStatusChange('done');
    }
  };

  return (
    <div className={`topic-card ${status}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <div style={{ marginTop: '2px' }}>
            <CustomCheckbox checked={isDone} onChange={handleCheckboxClick} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h3 className="font-sans text-base" style={{ fontWeight: 500, margin: 0, color: 'var(--color-text-primary)' }}>
                {topic.title}
              </h3>
              {topic.gap_filled && <GapBadge />}
            </div>
            <p className="font-sans text-sm" style={{ color: 'var(--color-text-secondary)', marginTop: '4px', marginBottom: '12px' }}>
              {topic.description}
            </p>

            {topic.resources && topic.resources.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {topic.resources.map((res, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <ResourcePill 
                      type={res.type} 
                      label={res.label} 
                      url={res.url} 
                      isWatched={watchedResources[`${roadmapId}_${topic.id}_${res.url}`]} 
                    />
                    <button 
                      onClick={(e) => { e.stopPropagation(); onToggleResource(res.url); }}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-text-muted)',
                        cursor: 'pointer',
                        fontSize: '11px',
                        padding: '2px'
                      }}
                      title="Toggle watched status"
                    >
                      {watchedResources[`${roadmapId}_${topic.id}_${res.url}`] ? '↺' : '✓'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ 
          fontFamily: 'Geist, sans-serif', 
          fontSize: '11px', 
          letterSpacing: '0.08em', 
          textTransform: 'uppercase',
          color: 'var(--color-text-muted)',
          flexShrink: 0
        }}>
          {statusLabel}
        </div>
      </div>
    </div>
  );
};
