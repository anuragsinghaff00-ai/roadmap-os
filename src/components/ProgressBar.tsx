import React from 'react';

interface ProgressBarProps {
  done: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ done, total }) => {
  // Derive count from Math.round((done/total) * 20)
  const percent = total > 0 ? done / total : 0;
  const blocksFilled = Math.round(percent * 20);
  const blocksEmpty = 20 - blocksFilled;
  
  const filledStr = '█'.repeat(blocksFilled);
  const emptyStr = '░'.repeat(blocksEmpty);

  return (
    <div className="progress-bar">
      <span>[{filledStr}</span>
      <span className="empty">{emptyStr}]</span>
      <span className="label">{done}/{total} topics</span>
    </div>
  );
};
