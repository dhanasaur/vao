import React from 'react';
import { activity } from '../data/activity';

const COLOR = {
  'bg-amber-gov':  { dot: '#D97706' },
  'bg-olive':      { dot: '#4A7C45' },
  'bg-red-gov':    { dot: '#B91C1C' },
  'bg-blue-gov':   { dot: '#B85C38' }, // Map to rust
  'bg-slate-dark': { dot: '#6B6B5E' },
};

export default function ActivityFeed() {
  return (
    <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ fontSize: 16, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E', marginBottom: 20 }}>
        Recent Activity
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0, position: 'relative', paddingLeft: 4 }}>
        {/* Timeline line */}
        <div style={{ position: 'absolute', left: 13, top: 12, bottom: 12, width: 2, background: '#EEE9DF', borderRadius: 1 }} />

        {activity.map((item, i) => {
          const c = COLOR[item.color] || COLOR['bg-slate-dark'];
          return (
            <div key={item.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '12px 0', position: 'relative' }}>
              {/* Dot */}
              <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid #FDFDFC`, background: c.dot, zIndex: 1, marginTop: 2, boxShadow: '0 0 0 1px #DDD8CC' }} />

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, color: '#1C1C1C', lineHeight: 1.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.desc}</div>
                <div style={{ fontSize: 12, color: '#6B6B5E', marginTop: 4 }}>{item.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
