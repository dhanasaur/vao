import React from 'react';

function StatusBadge({ status }) {
  const map = {
    'Active':  { bg: '#FAFAF6', color: '#4A7C45', border: '#4A7C45', dot: true },
    'Pending': { bg: '#FAFAF6', color: '#D97706', border: '#D97706', dot: false },
    'Suspended':{ bg: '#FAFAF6', color: '#B91C1C', border: '#B91C1C', dot: false }
  };
  const s = map[status];
  return (
    <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontSize: 11, fontWeight: 500, padding: '4px 10px', borderRadius: 999, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      {s.dot && <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.color, display: 'inline-block' }} />}
      {status}
    </span>
  );
}

export default function FarmerRegistry({ rows, pendingRows, onApprove, onSuspend }) {
  const hasPending = pendingRows && pendingRows.length > 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, height: '100%' }}>
      
      {/* Pending Strip */}
      {hasPending && (
        <div style={{ border: '1px solid #C8A96E', background: '#FAFAF6', borderRadius: 8, padding: '24px', flexShrink: 0 }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, color: '#D97706', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 16 }}>Pending Registrations ({pendingRows.length})</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
            {pendingRows.map(f => (
              <div key={f.id} style={{ background: '#FDFDFC', border: '1px solid #DDD8CC', borderRadius: 6, padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ minWidth: 0, paddingRight: 12 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, color: '#1C1C1C', marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: '#6B6B5E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{f.village} · {f.land} AC · {f.crops[0]}{f.crops.length > 1 ? ', ...' : ''}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button onClick={() => onApprove(f.id)} className="btn-primary" style={{ padding: '6px 12px', fontSize: 13 }}>Approve</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Table */}
      <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #DDD8CC', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FAFAF6', flexShrink: 0 }}>
          <h2 style={{ fontSize: 20, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E' }}>Registered Farmers</h2>
          <input className="input-dark" type="text" placeholder="Search by name or Aadhaar..." style={{ width: 280, background: '#FDFDFC', border: '1px solid #DDD8CC', color: '#1C1C1C', padding: '8px 12px', borderRadius: 6, fontSize: 14, outline: 'none' }} />
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {rows.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', opacity: 0.6 }}>
               <div style={{ fontSize: 32, marginBottom: 12 }}>◉</div>
               <div style={{ fontSize: 16, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E' }}>Registry Empty</div>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
              <thead style={{ position: 'sticky', top: 0, zIndex: 10 }}>
                <tr>
                  <th className="th-cell" style={{ width: 100 }}>Farmer ID</th>
                  <th className="th-cell" style={{ width: 180 }}>Name</th>
                  <th className="th-cell" style={{ width: 120 }}>Aadhaar</th>
                  <th className="th-cell" style={{ width: 200 }}>Village</th>
                  <th className="th-cell" style={{ width: 100, textAlign: 'center' }}>Lots</th>
                  <th className="th-cell" style={{ width: 120 }}>Status</th>
                  <th className="th-cell" style={{ width: 140, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(f => (
                  <tr key={f.id} className="tr-hover">
                    <td className="td-cell" style={{ fontFamily: '"DM Mono", monospace', fontSize: 13, color: '#6B6B5E' }}>{f.id}</td>
                    <td className="td-cell" style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={f.name}>{f.name}</td>
                    <td className="td-cell" style={{ fontFamily: '"DM Mono", monospace', fontSize: 13 }}>{f.aadhaar}</td>
                    <td className="td-cell" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={f.village}>{f.village}</td>
                    <td className="td-cell" style={{ textAlign: 'center', fontFamily: '"DM Mono", monospace', fontWeight: 500 }}>{f.listings > 0 ? f.listings : '—'}</td>
                    <td className="td-cell">
                      <StatusBadge status={f.status} />
                    </td>
                    <td className="td-cell" style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 16, justifyContent: 'flex-end' }}>
                        <button style={{ fontSize: 13, fontWeight: 500, color: '#B85C38', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>View Profile</button>
                        {f.status === 'Active' && <button onClick={() => onSuspend(f.id)} style={{ fontSize: 13, fontWeight: 500, color: '#B91C1C', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Suspend</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
