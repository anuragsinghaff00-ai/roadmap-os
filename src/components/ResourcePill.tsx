import React from 'react';
import type { ResourceType } from '../types';

interface ResourcePillProps {
  type: ResourceType;
  label: string;
  url: string;
  isWatched?: boolean;
  onToggleWatch?: (e: React.MouseEvent) => void;
}

export const ResourcePill: React.FC<ResourcePillProps> = ({ type, label, url, isWatched, onToggleWatch }) => {
  const typeClass = `pill-${type.toLowerCase()}`;
  
  const handleClick = (e: React.MouseEvent) => {
    // If the click is on the pill, open the URL.
    // If there's an internal toggle action, we might need to handle it separately,
    // but the spec says "Click target: entire pill -> opens in new tab".
  };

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
