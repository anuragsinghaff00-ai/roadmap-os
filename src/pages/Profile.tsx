import React from 'react';
import { useStore } from '../store/useStore';

export const Profile: React.FC = () => {
  const profile = useStore(state => state.profile);
  const updateProfile = useStore(state => state.updateProfile);

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="font-sans text-xl" style={{ fontWeight: 500, marginBottom: '32px' }}>Profile Settings</h1>
      
      <div className="topic-card" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div>
          <label className="font-mono text-xs" style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: '8px' }}>DISPLAY NAME</label>
          <input 
            type="text" 
            value={profile.name}
            onChange={(e) => updateProfile({ name: e.target.value })}
            style={{
              width: '100%',
              padding: '12px',
              background: 'var(--color-surface-2)',
              border: '1px solid var(--color-border-2)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-text-primary)',
              fontFamily: 'Geist',
              fontSize: '15px'
            }}
          />
        </div>

        <div>
          <label className="font-mono text-xs" style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: '8px' }}>TARGET ROLE</label>
          <input 
            type="text" 
            value={profile.role}
            onChange={(e) => updateProfile({ role: e.target.value })}
            style={{
              width: '100%',
              padding: '12px',
              background: 'var(--color-surface-2)',
              border: '1px solid var(--color-border-2)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-text-primary)',
              fontFamily: 'Geist',
              fontSize: '15px'
            }}
          />
        </div>

        <div>
          <label className="font-mono text-xs" style={{ color: 'var(--color-text-muted)', display: 'block', marginBottom: '8px' }}>THEME</label>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button 
              className={profile.theme === 'dark' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => updateProfile({ theme: 'dark' })}
            >
              Dark Theme
            </button>
            <button 
              className={profile.theme === 'light' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => updateProfile({ theme: 'light' })}
            >
              Light Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
