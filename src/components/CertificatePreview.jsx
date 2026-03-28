import React from 'react';

export default function CertificatePreview({ lot, finalScore, finalGrade }) {
  const gradeColor = finalGrade === 'A' ? '#4A7C45' : finalGrade === 'B' ? '#D97706' : '#B91C1C';

  return (
    <div className="animate-slide-up" style={{ background: '#FDFDFC', border: '1px solid #DDD8CC', borderRadius: 8, overflow: 'hidden' }}>
      {/* Certificate header band */}
      <div style={{ background: '#F5F0E8', borderBottom: '1px solid #DDD8CC', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#2D3A1E', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: '"DM Serif Display", serif' }}>FARMCARE Quality Certificate</div>
          <div style={{ fontSize: 11, color: '#6B6B5E', marginTop: 4 }}>Dept. of Agriculture, Government of India</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid #DDD8CC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#B85C38', background: '#FAFAF6', fontFamily: 'serif' }}>IND</div>
      </div>

      {/* Body */}
      <div style={{ padding: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 32px', marginBottom: 24 }}>
          {[
            ['Cert ID',     lot.certId, true],
            ['Date Issued', '12 Jun 2025', false],
            ['Lot ID',      lot.id, true],
            ['Farmer',      lot.farmer, false],
            ['Crop',        lot.crop, false],
            ['Grade',       `${finalScore} / 100 — Grade ${finalGrade}`, true, gradeColor],
          ].map(([key, val, mono, col]) => (
            <div key={key}>
              <div style={{ fontSize: 11, color: '#6B6B5E', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>{key}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: col || '#1C1C1C', fontFamily: mono ? '"DM Mono", monospace' : 'inherit', fontFeatureSettings: mono ? '"tnum"' : 'normal' }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ paddingTop: 20, borderTop: '1px solid #EEE9DF', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ width: 56, height: 56, background: '#FAFAF6', border: '1px solid #DDD8CC', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: '#6B6B5E' }}>▣</div>
          <div style={{ flex: 1, margin: '0 20px' }}>
            <div style={{ fontSize: 12, color: '#6B6B5E', lineHeight: 1.5 }}>Scan to verify on FARMCARE Registry</div>
          </div>
          <button className="btn-ghost" style={{ fontSize: 13, padding: '8px 16px' }}>Download PDF ↓</button>
        </div>
      </div>
    </div>
  );
}
