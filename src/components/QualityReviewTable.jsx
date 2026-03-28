import React from 'react';

function scorePill(score) {
  if (score >= 85) return { bg: '#4A7C45', color: '#F5F0E8', border: '#4A7C45' };
  if (score >= 70) return { bg: '#D97706', color: '#F5F0E8', border: '#D97706' };
  return { bg: '#B91C1C', color: '#F5F0E8', border: '#B91C1C' };
}

function statusColor(status) {
  if (status.includes('Confirmed')) return '#4A7C45';
  if (status.includes('Pending'))   return '#D97706';
  if (status.includes('Rejected'))  return '#B91C1C';
  return '#1C1C1C';
}

export default function QualityReviewTable({ rows, selectedLot, onSelectRow }) {
  const compact = !!selectedLot;

  if (!rows || rows.length === 0) {
    return (
      <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 12, opacity: 0.5 }}>◈</div>
        <div style={{ fontSize: 16, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E', marginBottom: 4 }}>All Caught Up</div>
        <div style={{ fontSize: 13, color: '#6B6B5E' }}>No pending quality reviews in the queue.</div>
      </div>
    );
  }

  return (
    <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
            <tr>
              <th className="th-cell" style={{ width: 110 }}>Lot ID</th>
              {!compact && <th className="th-cell" style={{ width: 160 }}>Farmer</th>}
              {!compact && <th className="th-cell">Crop</th>}
              {!compact && <th className="th-cell" style={{ width: 140 }}>Submitted By</th>}
              <th className="th-cell" style={{ width: 100, textAlign: 'right' }}>Score</th>
              {!compact && <th className="th-cell" style={{ width: 140 }}>Status</th>}
              {!compact && <th className="th-cell" style={{ width: 100, textAlign: 'right' }}>Action</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => {
              const isActive = selectedLot?.id === row.id;
              let sum = 0;
              Object.keys(row.scores).forEach(k => { sum += row.scores[k] * row.weights[k]; });
              const s = Math.round(sum);
              const pill = scorePill(s);

              return (
                <tr
                  key={row.id}
                  onClick={() => onSelectRow(row)}
                  className="tr-hover"
                  style={{
                    cursor: 'pointer',
                    background: isActive ? '#FAFAF6' : 'transparent',
                    borderLeft: isActive ? '3px solid #2D3A1E' : '3px solid transparent',
                    transition: 'background 120ms',
                  }}
                >
                  <td className="td-cell" style={{ fontFamily: '"DM Mono", monospace', fontSize: 13, color: '#6B6B5E' }}>{row.id}</td>
                  {!compact && <td className="td-cell" style={{ fontWeight: 500, color: '#1C1C1C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={row.farmer}>{row.farmer}</td>}
                  {!compact && <td className="td-cell" style={{ color: '#1C1C1C', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={row.crop}>{row.crop}</td>}
                  {!compact && <td className="td-cell" style={{ fontSize: 13, color: '#6B6B5E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.submittedBy}</td>}
                  <td className="td-cell" style={{ textAlign: 'right' }}>
                    <span style={{ background: pill.bg, color: pill.color, border: `1px solid ${pill.border}`, fontFamily: '"DM Mono", monospace', fontSize: 12, fontWeight: 500, padding: '4px 10px', borderRadius: 999, display: 'inline-block', fontFeatureSettings: '"tnum"' }}>
                      {s}
                    </span>
                  </td>
                  {!compact && (
                    <td className="td-cell">
                      <span style={{ fontSize: 13, fontWeight: 500, color: statusColor(row.status) }}>{row.status}</span>
                    </td>
                  )}
                  {!compact && (
                    <td className="td-cell" style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: 13, fontWeight: 500, color: '#B85C38', cursor: 'pointer' }}>Review →</span>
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
