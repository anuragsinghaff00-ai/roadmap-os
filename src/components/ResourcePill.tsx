import React from 'react';
import type { ResourceType } from '../types';

interface ResourcePillProps {
  type: ResourceType;
  label: string;
  url: string;
  isWatched?: boolean;
}

export const ResourcePill: React.FC<ResourcePillProps> = ({ type, label, url, isWatched }) => {
  const typeClass = `pill-${type.toLowerCase()}`;
  
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`resource-pill ${typeClass} ${isWatched ? 'done' : ''}`}
    >
      {isWatched && <span style={{ marginRight: '2px' }}>✓</span>}
      <span className="font-mono" style={{ fontWeight: 500 }}>{type}</span>
      <span className="font-sans text-xs">{label}</span>
      <span style={{ opacity: 0.6 }}>→</span>
    </a>
  );
};
