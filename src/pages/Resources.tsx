import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import backendRoadmap from '../data/backend-roadmap.json';
import { ResourcePill } from '../components/ResourcePill';

export const Resources: React.FC = () => {
  const roadmapId = backendRoadmap.roadmap_id;
  const watchedResources = useStore(state => state.watchedResources);
  const toggleResourceWatched = useStore(state => state.toggleResourceWatched);

  const [filterType, setFilterType] = useState('ALL');

  const allResources: any[] = [];
  backendRoadmap.phases.forEach(phase => {
    phase.topics.forEach(topic => {
      topic.resources?.forEach(res => {
        allResources.push({
          ...res,
          topicId: topic.id,
          topicTitle: topic.title,
          phaseNumber: phase.phase
        });
      });
    });
  });

  const filteredResources = allResources.filter(r => filterType === 'ALL' || r.type === filterType);
  const watchedCount = allResources.filter(r => watchedResources[`${roadmapId}_${r.topicId}_${r.url}`]).length;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h1 className="font-sans text-xl" style={{ fontWeight: 500, marginBottom: '8px' }}>Resource Hub</h1>
      <p className="font-sans text-sm" style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
        {allResources.length} total resources · {watchedCount} watched ({Math.round((watchedCount / allResources.length) * 100) || 0}%)
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
        {['ALL', 'YT', 'CS', 'BBG', 'GCP'].map(type => (
          <button 
            key={type}
            className={filterType === type ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setFilterType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {filteredResources.map((res, idx) => {
          const isWatched = watchedResources[`${roadmapId}_${res.topicId}_${res.url}`];
          return (
            <div key={idx} className="topic-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <ResourcePill type={res.type} label={res.label} url={res.url} />
                <button 
                  onClick={() => toggleResourceWatched(roadmapId, res.topicId, res.url)}
                  style={{
                    background: isWatched ? 'var(--color-accent)' : 'transparent',
                    border: isWatched ? 'none' : '1px solid var(--color-border-2)',
                    color: isWatched ? 'var(--color-void)' : 'var(--color-text-muted)',
                    borderRadius: 'var(--radius-sm)',
                    width: '24px',
                    height: '24px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {isWatched ? '✓' : ''}
                </button>
              </div>
              <div>
                <div className="font-sans text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  Phase {res.phaseNumber} · {res.topicTitle}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
