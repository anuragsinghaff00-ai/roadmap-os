import React from 'react';

interface CompletionRingProps {
  percent: number;
}

export const CompletionRing: React.FC<CompletionRingProps> = ({ percent }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div style={{ position: 'relative', width: '120px', height: '120px' }}>
      <svg width="120" height="120" style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="transparent"
          stroke="var(--color-border-2)"
          strokeWidth="6"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="transparent"
          stroke="var(--color-accent)"
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div style={{ 
        position: 'absolute', 
        inset: 0, 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <span className="font-mono text-3xl" style={{ lineHeight: 1 }}>{Math.round(percent)}%</span>
        <span className="font-sans text-xs" style={{ color: 'var(--color-text-secondary)', marginTop: '4px' }}>complete</span>
      </div>
    </div>
  );
};
