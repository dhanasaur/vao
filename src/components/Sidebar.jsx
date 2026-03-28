import React from 'react';

const NAV = [
  {
    label: 'Overview',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: '⊞' }],
  },
  {
    label: 'Farmers',
    items: [
      { id: 'farmers', label: 'Farmer Registry', icon: '◉', badgeKey: 'pendingFarmers' },
    ],
  },
  {
    label: 'Quality',
    items: [
      { id: 'quality', label: 'Quality Reviews', icon: '◈', badgeKey: 'pendingQuality' },
    ],
  },
  {
    label: 'Marketplace',
    items: [
      { id: 'auction', label: 'Auction Control', icon: '◆' },
    ],
  },
  {
    label: 'Reports',
    items: [
      { id: 'reports', label: 'Village Reports', icon: '◧' },
    ],
  },
];

export default function Sidebar({ activePage, setActivePage, pendingQuality, pendingFarmers }) {
  const badges = { pendingQuality, pendingFarmers };

  return (
    <aside
      style={{ width: 240, background: '#2D3A1E', borderRight: '1px solid #3E5028' }}
      className="flex flex-col shrink-0 h-full overflow-hidden z-20"
    >
      {/* Brand */}
      <div style={{ padding: '28px 24px 20px' }}>
        <div className="flex items-center gap-2">
          <div
            style={{
              width: 30, height: 30, borderRadius: 8,
              background: '#E4C98A',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, color: '#2D3A1E', fontWeight: 600, fontFamily: '"DM Serif Display", serif'
            }}
          >
            F
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 500, color: '#F5F0E8', letterSpacing: '0.01em', fontFamily: '"DM Serif Display", serif' }}>
              FARMCARE
            </div>
            <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#E4C98A', opacity: 0.8, marginTop: 1 }}>
              Govt. of India
            </div>
          </div>
        </div>
      </div>

      {/* Officer Card */}
      <div style={{ margin: '0 16px 24px', padding: '12px 14px', background: '#3E5028', borderRadius: 8 }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#F5F0E8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#2D3A1E', flexShrink: 0, fontFamily: 'serif' }}>
            RK
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#F5F0E8', lineHeight: 1.2 }}>R. Kumar</div>
            <div style={{ fontSize: 11, color: '#E4C98A', lineHeight: 1.4, opacity: 0.9 }}>Palampur, Kangra</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '0 12px' }}>
        {NAV.map((section) => (
          <div key={section.label} style={{ marginBottom: 24 }}>
            <div style={{ padding: '0 12px 8px', fontSize: 10, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C8A96E', opacity: 0.7 }}>
              {section.label}
            </div>
            {section.items.map((item) => {
              const targetId = item.id;
              const isActive = activePage === targetId;
              const badge = item.badgeKey ? badges[item.badgeKey] : null;

              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(targetId)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '9px 12px',
                    borderRadius: 8,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: isActive ? 500 : 400,
                    color: isActive ? '#2D3A1E' : '#F5F0E8',
                    background: isActive ? '#E4C98A' : 'transparent',
                    textAlign: 'left',
                    position: 'relative',
                    transition: 'all 150ms ease',
                    marginBottom: 2,
                    outline: 'none',
                  }}
                  onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = '#3E5028'; }}}
                  onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; }}}
                >
                  <span style={{ fontSize: 14, opacity: isActive ? 1 : 0.6 }}>{item.icon}</span>
                  <span>{item.label}</span>
                  {badge > 0 && (
                    <span style={{ marginLeft: 'auto', background: isActive ? '#B85C38' : '#D97706', color: '#FFF', fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, fontFamily: '"DM Mono", monospace' }}>
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid #3E5028' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            style={{ fontSize: 13, color: '#F5F0E8', background: 'none', border: 'none', cursor: 'pointer', padding: 0, opacity: 0.7, transition: 'opacity 150ms' }}
            onMouseEnter={e => e.currentTarget.style.opacity = 1}
            onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
          >
            Logout
          </button>
          <div style={{ fontSize: 11, color: '#C8A96E', fontFamily: '"DM Mono", monospace', opacity: 0.6 }}>v2.0</div>
        </div>
      </div>
    </aside>
  );
}
