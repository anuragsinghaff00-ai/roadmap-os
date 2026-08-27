import React from 'react';
import { useStore } from '../store/useStore';
import { CompletionRing } from '../components/CompletionRing';
import backendRoadmap from '../data/backend-roadmap.json';
import { ProgressBar } from '../components/ProgressBar';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const profile = useStore(state => state.profile);
  const progress = useStore(state => state.progress);
  const xp = useStore(state => state.xp);

  let totalTopics = 0;
  let completedTopics = 0;
  
  const phaseStats = backendRoadmap.phases.map(phase => {
    let pTotal = phase.topics.length;
    let pDone = 0;
    
    phase.topics.forEach(topic => {
      totalTopics++;
      if (progress[`${backendRoadmap.roadmap_id}_${topic.id}`]?.status === 'done') {
        completedTopics++;
        pDone++;
      }
    });

    return { ...phase, pTotal, pDone };
  });

  const percentComplete = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;

  // Level Logic
  let level = 'Beginner';
  let nextLevelXp = 200;
  if (xp >= 200) { level = 'Junior Dev'; nextLevelXp = 500; }
  if (xp >= 500) { level = 'Mid-level'; nextLevelXp = 1000; }
  if (xp >= 1000) { level = 'Senior Dev'; nextLevelXp = 2000; }
  if (xp >= 2000) { level = 'FAANG-Ready'; nextLevelXp = 5000; }

  const nextLevelIn = nextLevelXp - xp;
  const levelPercent = (xp / nextLevelXp) * 100;
  const blocksFilled = Math.round((levelPercent / 100) * 20);
  const filledStr = '█'.repeat(Math.min(blocksFilled, 20));
  const emptyStr = '░'.repeat(Math.max(20 - blocksFilled, 0));

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 className="font-sans text-xl" style={{ fontWeight: 500, marginBottom: '32px' }}>
        Good morning, {profile.name}! Keep building.
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '48px' }}>
        {/* Profile & XP Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: profile.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-void)', fontSize: '20px', fontWeight: 'bold' }}>
              {profile.name.charAt(0)}
            </div>
            <div>
              <div className="font-sans text-lg" style={{ fontWeight: 500 }}>{profile.name}</div>
              <div className="font-sans text-sm" style={{ color: 'var(--color-text-secondary)' }}>{profile.role}</div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
              <div className="xp-number font-mono text-3xl" style={{ color: 'var(--color-text-primary)' }}>
                {xp.toLocaleString()} XP
              </div>
              <div style={{ fontSize: '32px' }}>🔥 <span className="font-mono" style={{ color: 'var(--color-warn)' }}>14</span></div>
            </div>
            <div style={{ marginTop: '8px' }}>
              <span className="font-mono" style={{ fontSize: '10px', color: 'var(--color-accent)' }}>
                {filledStr}
                <span style={{ color: 'var(--color-border-2)' }}>{emptyStr}</span>
              </span>
              <span style={{ marginLeft: '12px', fontSize: '13px', color: 'var(--color-signal)' }}>
                {level} → Next in {nextLevelIn} XP
              </span>
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <CompletionRing percent={percentComplete} />
        </div>
      </div>

      <h2 className="font-mono" style={{ fontSize: '11px', letterSpacing: '0.15em', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '16px' }}>
        Phases
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
        {phaseStats.map(p => (
          <Link to="/roadmap/backend-v1" key={p.phase} style={{ textDecoration: 'none' }}>
            <div className="topic-card" style={{ padding: '16px', cursor: 'pointer' }}>
              <div className="font-mono text-xs" style={{ color: 'var(--color-text-muted)', marginBottom: '8px' }}>Phase {p.phase}</div>
              <div className="font-sans text-sm" style={{ fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '16px' }}>{p.title}</div>
              <ProgressBar done={p.pDone} total={p.pTotal} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
