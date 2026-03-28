import React from 'react';

const ACCENT = {
  'amber-gov': { bar: '#D97706', text: '#E4C98A', glow: 'rgba(217,119,6,0.1)' },
  'olive':     { bar: '#4A7C45', text: '#E4C98A', glow: 'rgba(74,124,69,0.1)' },
  'red-gov':   { bar: '#B91C1C', text: '#E4C98A', glow: 'rgba(185,28,28,0.1)' },
  'blue-gov':  { bar: '#B85C38', text: '#E4C98A', glow: 'rgba(184,92,56,0.1)' }, // Using rust for 'blue' mapping to fit Organic theme
};

export default function StatCard({ label, value, color, pulse }) {
  const c = ACCENT[color] || { bar: '#4A7C45', text: '#E4C98A', glow: 'transparent' };

  return (
    <div
      style={{
        background: '#2D3A1E', /* earth */
        border: '1px solid #3E5028',
        borderTop: `3px solid ${c.bar}`,
        borderRadius: 8,
        padding: '24px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        overflow: 'hidden',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      }}
    >
      {/* Subtle color wash */}
      <div style={{ position: 'absolute', inset: 0, background: c.glow, pointerEvents: 'none', borderRadius: 8, opacity: 0.8 }} />

      {pulse && (
        <span style={{ position: 'absolute', top: 20, right: 20, display: 'flex', width: 10, height: 10 }}>
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#B91C1C', animation: 'ping 1.2s cubic-bezier(0,0,0.2,1) infinite', opacity: 0.6 }} />
          <span style={{ position: 'relative', width: 10, height: 10, borderRadius: '50%', background: '#B91C1C', display: 'block' }} />
        </span>
      )}

      <div style={{ fontFamily: 'inherit', fontSize: 13, fontWeight: 500, letterSpacing: '0.02em', color: '#F5F0E8', position: 'relative' }}>
        {label}
      </div>

      <div style={{ fontFamily: '"DM Serif Display", serif', fontSize: 36, color: c.text, lineHeight: 1, position: 'relative' }}>
        {value}
      </div>
    </div>
  );
}
