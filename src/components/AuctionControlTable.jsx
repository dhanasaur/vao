import React, { useState, useEffect } from 'react';

function fmt(s) {
  if (s == null || s < 0) return '--:--:--';
  if (s === 0) return '00:00:00';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return [h, m, sec].map(n => String(n).padStart(2, '0')).join(':');
}

function StatusBadge({ status }) {
  const map = {
    'Live':             { bg: '#B91C1C', color: '#FDFDFC', border: '#B91C1C', dot: true },
    'Scheduled':        { bg: '#FDFDFC', color: '#B85C38', border: '#B85C38' },
    'Pending Approval': { bg: '#FDFDFC', color: '#D97706', border: '#D97706' },
    'Ended':            { bg: '#FAFAF6', color: '#6B6B5E', border: '#DDD8CC' },
    'Paused':           { bg: '#FAFAF6', color: '#B85C38', border: '#DDD8CC' },
  };
  const s = map[status] || map['Ended'];
  return (
    <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontSize: 11, fontWeight: 500, padding: '4px 10px', borderRadius: 999, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: '"DM Sans", sans-serif' }}>
      {s.dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FDFDFC', display: 'inline-block', animation: 'ping-dot 1.5s ease infinite' }} />}
      {status}
    </span>
  );
}

export default function AuctionControlTable({ rows, selectedLot, onSelectRow }) {
  const [ticks, setTicks] = useState(0);
  useEffect(() => { const t = setInterval(() => setTicks(n => n + 1), 1000); return () => clearInterval(t); }, []);
  const compact = !!selectedLot;

  if (!rows || rows.length === 0) {
    return (
      <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 12, opacity: 0.5 }}>◆</div>
        <div style={{ fontSize: 16, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E', marginBottom: 4 }}>No Auctions Found</div>
        <div style={{ fontSize: 13, color: '#6B6B5E' }}>There are currently no active or scheduled auctions.</div>
      </div>
    );
  }

  return (
    <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
            <tr>
              <th className="th-cell" style={{ width: compact ? 220 : 280 }}>Lot</th>
              {!compact && <th className="th-cell" style={{ width: 160 }}>Farmer</th>}
              {!compact && <th className="th-cell" style={{ width: 100, textAlign: 'right' }}>Start ₹</th>}
              {!compact && <th className="th-cell" style={{ width: 120, textAlign: 'right' }}>Current Bid</th>}
              <th className="th-cell" style={{ width: 120 }}>Status</th>
              {!compact && <th className="th-cell" style={{ width: 180, textAlign: 'right' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => {
              const isActive = selectedLot?.id === row.id;
              const timeLeft = row.endsInSeconds ? Math.max(0, row.endsInSeconds - ticks) : null;
              return (
                <tr
                  key={row.id}
                  onClick={() => onSelectRow(row)}
                  className="tr-hover"
                  style={{ cursor: 'pointer', background: isActive ? '#FAFAF6' : 'transparent', borderLeft: isActive ? '3px solid #2D3A1E' : '3px solid transparent', transition: 'background 120ms' }}
                >
                  <td className="td-cell" style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 12, color: '#6B6B5E', marginBottom: 4 }}>{row.id}</div>
                    <div style={{ fontSize: 15, fontWeight: 500, color: '#1C1C1C', fontFamily: '"DM Serif Display", serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={row.crop}>{row.crop}</div>
                  </td>
                  {!compact && <td className="td-cell" style={{ color: '#1C1C1C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={row.farmer}>{row.farmer}</td>}
                  {!compact && <td className="td-cell" style={{ textAlign: 'right', fontFamily: '"DM Mono", monospace', fontSize: 14, color: '#1C1C1C', fontFeatureSettings: '"tnum"' }}>₹{row.startPrice}</td>}
                  {!compact && (
                    <td className="td-cell" style={{ textAlign: 'right' }}>
                      {row.currentBid
                        ? <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 15, fontWeight: 500, color: '#4A7C45', fontFeatureSettings: '"tnum"' }}>₹{row.currentBid.toFixed(2)}</span>
                        : <span style={{ color: '#6B6B5E' }}>—</span>
                      }
                    </td>
                  )}
                  <td className="td-cell">
                    <div style={{ marginBottom: 6 }}><StatusBadge status={row.status} /></div>
                    {row.status === 'Live' && (
                      <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 13, color: '#B91C1C', fontFeatureSettings: '"tnum"' }}>{fmt(timeLeft)}</div>
                    )}
                  </td>
                  {!compact && (
                    <td className="td-cell" style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 16, justifyConten: 'flex-end', justifyContent: 'flex-end' }}>
                        {row.status === 'Pending Approval' && <button style={{ fontSize: 13, fontWeight: 500, color: '#4A7C45', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Approve</button>}
                        {row.status === 'Live' && <button style={{ fontSize: 13, fontWeight: 500, color: '#D97706', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Pause</button>}
                        {row.status === 'Live' && <button style={{ fontSize: 13, fontWeight: 500, color: '#B91C1C', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>End</button>}
                        {row.status === 'Live' && <button style={{ fontSize: 13, fontWeight: 500, color: '#B85C38', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Bids</button>}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
