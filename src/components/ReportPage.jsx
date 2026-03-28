import React from 'react';

export default function ReportPage({ onGenerateReport }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 1024, height: '100%' }}>
      {/* Header Strip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FDFDFC', padding: '20px 24px', border: '1px solid #DDD8CC', borderRadius: 8 }}>
        <h2 style={{ fontSize: 24, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E' }}>Village Reports — Palampur</h2>
        <select style={{ padding: '8px 16px', border: '1px solid #DDD8CC', borderRadius: 6, background: '#FAFAF6', color: '#1C1C1C', fontSize: 14, outline: 'none', cursor: 'pointer' }}>
          <option>June 2025</option>
          <option>May 2025</option>
          <option>Q1 2025</option>
        </select>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: 32, flex: 1 }}>
        {/* Left Col - Charts/Data */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {/* Mock Chart 1 */}
          <div className="card-border" style={{ background: '#FDFDFC', padding: '28px 32px', borderRadius: 8 }}>
            <h3 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B6B5E', marginBottom: 24 }}>Crop Intake Volume (Tons)</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 160, paddingBottom: 16, borderBottom: '1px solid #DDD8CC' }}>
              {[
                { label: 'Wheat', val: 80, col: '#E4C98A' },
                { label: 'Maize', val: 40, col: '#C8A96E' },
                { label: 'Dal',   val: 60, col: '#B85C38' },
                { label: 'Onion', val: 90, col: '#4A7C45' },
                { label: 'Cotton',val: 30, col: '#DDD8CC' },
              ].map(bar => (
                <div key={bar.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 12, color: '#1C1C1C', fontFeatureSettings: '"tnum"' }}>{bar.val}</div>
                  <div style={{ width: '100%', background: bar.col, height: `${bar.val}%`, borderRadius: '4px 4px 0 0', transition: 'height 1s cubic-bezier(0,0,0.2,1)' }} />
                  <div style={{ fontSize: 12, color: '#6B6B5E' }}>{bar.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-border" style={{ background: '#FDFDFC', padding: '28px 32px', borderRadius: 8 }}>
            <h3 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B6B5E', marginBottom: 20 }}>Top Performers</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left',   paddingBottom: 12, fontSize: 11, color: '#6B6B5E', borderBottom: '1px solid #EEE9DF' }}>Farmer</th>
                  <th style={{ textAlign: 'right',  paddingBottom: 12, fontSize: 11, color: '#6B6B5E', borderBottom: '1px solid #EEE9DF' }}>Vol Supplied</th>
                  <th style={{ textAlign: 'right',  paddingBottom: 12, fontSize: 11, color: '#6B6B5E', borderBottom: '1px solid #EEE9DF' }}>Avg Score</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { n: 'Ramesh Patel', v: '14.2', s: '94' },
                  { n: 'Anil Yadav',   v: '11.8', s: '88' },
                  { n: 'Kavita Sharma',v: '9.4',  s: '91' },
                ].map((r, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #EEE9DF' }}>
                    <td style={{ padding: '16px 0', fontSize: 14, color: '#1C1C1C', fontWeight: 500 }}>{r.n}</td>
                    <td style={{ padding: '16px 0', textAlign: 'right', fontFamily: '"DM Mono", monospace', fontSize: 13 }}>{r.v} t</td>
                    <td style={{ padding: '16px 0', textAlign: 'right', fontFamily: '"DM Mono", monospace', fontSize: 13, color: '#4A7C45', fontWeight: 600 }}>{r.s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Col - Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card-border" style={{ background: '#2D3A1E', borderRadius: 8, padding: '32px 28px', color: '#F5F0E8' }}>
            <h3 style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#E4C98A', marginBottom: 12, fontWeight: 600 }}>Export Capabilities</h3>
            <p style={{ fontSize: 14, lineHeight: 1.5, color: '#DDD8CC', marginBottom: 32 }}>Download aggregated data dumps compliant with Govt of India Secretariat specifications, or generate localized print reports.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <button 
                onClick={onGenerateReport}
                className="btn-primary" 
                style={{ width: '100%', textAlign: 'center', background: '#E4C98A', color: '#2D3A1E', fontWeight: 600 }}
              >
                Generate Print PDF
              </button>
              <button className="btn-ghost" style={{ width: '100%', textAlign: 'center', borderColor: '#3E5028', color: '#F5F0E8', hover: { background: '#3E5028' } }}>
                Export CSV Dump
              </button>
            </div>
          </div>

          <div className="card-border" style={{ background: '#FAFAF6', borderRadius: 8, padding: '32px 28px' }}>
            <h3 style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B6B5E', marginBottom: 16 }}>Key Metrics</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[
                ['Total Volume', '142.5 Tons'],
                ['Lots Processed', '84'],
                ['Clearance Rate', '94.2%'],
                ['Active Disputes', '2'],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 14, color: '#6B6B5E' }}>{k}</span>
                  <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 16, fontWeight: 500, color: '#1C1C1C' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
