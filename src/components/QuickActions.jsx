import React from 'react';

const ACTIONS = [
  { label: 'Review Quality Score', target: 'quality',  icon: '◈' },
  { label: 'Approve Farmer',       target: 'farmers',  icon: '◉' },
  { label: 'Start Auction',        target: 'auction',  icon: '◆' },
  { label: 'Generate Report',      target: 'reports',  icon: '◧' },
];

export default function QuickActions({ setActivePage }) {
  return (
    <div className="card-border" style={{ background: '#FAFAF6', borderRadius: 8, padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: 16, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E', marginBottom: 16 }}>
        Quick Actions
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1 }}>
        {ACTIONS.map((act) => (
          <button
            key={act.label}
            onClick={() => setActivePage(act.target)}
            className="btn-ghost"
            style={{
              padding: '16px 12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 8,
              height: '100%',
              background: '#FDFDFC',
            }}
          >
            <div style={{ fontSize: 20, color: '#B85C38' }}>{act.icon}</div>
            <div style={{ fontSize: 13, textAlign: 'left', lineHeight: 1.3 }}>{act.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
