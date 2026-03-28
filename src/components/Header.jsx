import React from 'react';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  farmers:   'Farmer Registry',
  quality:   'Quality Reviews',
  auction:   'Auction Control',
  reports:   'Village Reports',
};

export default function Header({ activePage, notifCount }) {
  const title = PAGE_TITLES[activePage] || 'FARMCARE';

  return (
    <header
      style={{
        height: 60,
        background: '#FAFAF6', /* surface */
        borderBottom: '1px solid #DDD8CC', /* border-soft */
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        flexShrink: 0,
        zIndex: 10,
      }}
    >
      {/* Breadcrumb / Title area */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <h1 style={{ fontSize: 22, color: '#1C1C1C', fontFamily: '"DM Serif Display", serif', margin: 0, letterSpacing: '0.01em' }}>
          {title}
        </h1>
        {activePage !== 'dashboard' && (
          <span style={{ fontSize: 13, color: '#6B6B5E' }}>Overview</span>
        )}
      </div>

      {/* Right cluster */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {/* Location + date */}
        <div style={{ fontSize: 12, fontFamily: '"DM Mono", monospace', color: '#6B6B5E', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          Palampur · 12 Jun 2025
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 20, background: '#DDD8CC' }} />

        {/* Bell */}
        <div style={{ position: 'relative', cursor: 'pointer', color: '#1C1C1C', transition: 'color 150ms', display: 'flex' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          {notifCount > 0 && (
            <span style={{
              position: 'absolute', top: -2, right: -2,
              width: 8, height: 8, borderRadius: '50%',
              background: '#D97706', /* amber */
              boxShadow: '0 0 0 2px #FAFAF6',
            }} />
          )}
        </div>

        {/* CTA */}
        <button className="btn-primary" style={{ padding: '8px 16px' }}>
          + New Quality Test
        </button>
      </div>
    </header>
  );
}
