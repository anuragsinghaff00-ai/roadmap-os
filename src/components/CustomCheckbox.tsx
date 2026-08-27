import React from 'react';

interface CustomCheckboxProps {
  checked: boolean;
  onChange: () => void;
}

export const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ checked, onChange }) => {
  return (
    <div 
      onClick={(e) => { e.stopPropagation(); onChange(); }}
      style={{
        width: '16px',
        height: '16px',
        borderRadius: 'var(--radius-sm)',
        border: `1px solid ${checked ? 'var(--color-accent)' : 'var(--color-border-2)'}`,
        background: checked ? 'var(--color-accent)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        flexShrink: 0
      }}
    >
      {checked && (
        <span style={{ color: 'var(--color-void)', fontSize: '10px', fontWeight: 'bold' }}>✓</span>
      )}
    </div>
  );
};
