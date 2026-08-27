import React from 'react';
import { useStore } from '../store/useStore';
import backendRoadmap from '../data/backend-roadmap.json';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

export const Analytics: React.FC = () => {
  const progress = useStore(state => state.progress);
  const roadmapId = backendRoadmap.roadmap_id;

  const data = backendRoadmap.phases.map(phase => {
    let pTotal = phase.topics.length;
    let pDone = 0;
    
    phase.topics.forEach(topic => {
      if (progress[`${roadmapId}_${topic.id}`]?.status === 'done') {
        pDone++;
      }
    });

    const percent = pTotal > 0 ? (pDone / pTotal) * 100 : 0;
    
    return {
      name: `Phase ${phase.phase}`,
      percent: Math.round(percent),
      done: pDone,
      total: pTotal
    };
  });

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 className="font-sans text-xl" style={{ fontWeight: 500, marginBottom: '32px' }}>Analytics</h1>
      
      <div className="topic-card" style={{ padding: '32px', height: '400px' }}>
        <h3 className="font-sans text-sm" style={{ color: 'var(--color-text-secondary)', marginBottom: '24px' }}>Phase Completion</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-border)" />
            <XAxis type="number" domain={[0, 100]} tick={{ fill: 'var(--color-text-muted)', fontSize: 11, fontFamily: 'Fragment Mono' }} stroke="var(--color-border)" />
            <YAxis dataKey="name" type="category" tick={{ fill: 'var(--color-text-muted)', fontSize: 11, fontFamily: 'Fragment Mono' }} stroke="var(--color-border)" />
            <Tooltip 
              cursor={{ fill: 'var(--color-surface-2)' }}
              contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-2)', borderRadius: '6px', fontSize: '13px', fontFamily: 'Geist' }} 
              itemStyle={{ color: 'var(--color-accent)' }}
            />
            <Bar dataKey="percent" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.percent > 75 ? 'var(--color-accent)' : entry.percent > 25 ? 'var(--color-cs)' : 'var(--color-border-2)'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
