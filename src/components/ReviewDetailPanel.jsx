import React, { useState, useEffect } from 'react';
import ScoreBreakdownTable from './ScoreBreakdownTable';
import CertificatePreview from './CertificatePreview';

export default function ReviewDetailPanel({ lot, onConfirm, onReject }) {
  const [editMode, setEditMode]       = useState(false);
  const [currentScores, setCurrentScores] = useState(lot?.scores || {});
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    if (lot) {
      setCurrentScores(lot.scores);
      setIsConfirmed(lot.status.includes('Confirmed'));
      setEditMode(false);
    }
  }, [lot]);

  if (!lot) {
    return (
      <div className="card-border" style={{ background: '#FAFAF6', borderRadius: 8, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B6B5E', fontSize: 14 }}>
        Select a lot to view review details
      </div>
    );
  }

  let sum = 0;
  Object.keys(currentScores).forEach(k => { sum += (currentScores[k] || 0) * lot.weights[k]; });
  const finalScoreNum = Number(sum.toFixed(1));
  let finalGrade = 'C';
  if (finalScoreNum >= 85) finalGrade = 'A';
  else if (finalScoreNum >= 70) finalGrade = 'B';

  return (
    <div className="card-border" style={{ background: '#FAFAF6', borderRadius: 8, padding: '32px 32px', overflowY: 'auto', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Lot header */}
      <div style={{ paddingBottom: 24, borderBottom: '1px solid #DDD8CC' }}>
        <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 12, color: '#6B6B5E', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 8 }}>{lot.id}</div>
        <div style={{ fontSize: 26, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E', marginBottom: 4 }}>{lot.crop}</div>
        <div style={{ fontSize: 14, color: '#6B6B5E' }}>{lot.farmer} · {lot.village}</div>
      </div>

      {/* Score table */}
      <ScoreBreakdownTable
        lot={lot}
        editMode={editMode}
        currentScores={currentScores}
        setCurrentScores={setCurrentScores}
      />

      {/* Submitted by */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#FDFDFC', border: '1px solid #EEE9DF', padding: '16px 20px', borderRadius: 8 }}>
        <div>
          <div style={{ fontSize: 11, color: '#6B6B5E', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>Submitted by</div>
          <div style={{ fontSize: 14, color: '#1C1C1C' }}>{lot.submittedBy} <span style={{ color: '#6B6B5E', marginLeft: 8 }}>{lot.submittedAt}</span></div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[1, 2].map(i => (
            <div key={i} style={{ width: 48, height: 40, background: '#F5F0E8', border: '1px solid #DDD8CC', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'pointer' }}>🖼️</div>
          ))}
        </div>
      </div>

      {/* Decision area */}
      {!isConfirmed ? (
        <div style={{ background: '#FDFDFC', border: '1px solid #DDD8CC', borderRadius: 8, padding: '24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#2D3A1E', letterSpacing: '0.10em', textTransform: 'uppercase', fontFamily: '"DM Sans", sans-serif' }}>FARMCARE Decision</div>

          <button
            className="btn-primary"
            style={{ width: '100%', textAlign: 'center', padding: '12px 0', fontSize: 15 }}
            onClick={() => { setIsConfirmed(true); setEditMode(false); onConfirm(lot.id, currentScores); }}
          >
            Confirm Score &amp; Issue Certificate
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <button
              className="btn-ghost"
              style={{ textAlign: 'center', background: editMode ? '#FAFAF6' : undefined, borderColor: editMode ? '#C8A96E' : undefined }}
              onClick={() => setEditMode(v => !v)}
            >
              {editMode ? 'Save Adjustments' : 'Adjust Scores'}
            </button>
            <button className="btn-danger" style={{ textAlign: 'center' }} onClick={() => onReject(lot.id)}>
              Reject — Re-test
            </button>
          </div>

          <textarea
            style={{ background: '#FAFAF6', border: '1px solid #DDD8CC', borderRadius: 6, padding: '12px 16px', fontSize: 14, color: '#1C1C1C', resize: 'none', outline: 'none', width: '100%', fontFamily: 'inherit', transition: 'border-color 150ms' }}
            rows={2}
            placeholder="Add remarks for farmer record…"
            onFocus={e => e.target.style.borderColor = '#B85C38'}
            onBlur={e => e.target.style.borderColor = '#DDD8CC'}
          />
        </div>
      ) : (
        <CertificatePreview lot={lot} finalScore={finalScoreNum} finalGrade={finalGrade} />
      )}
    </div>
  );
}
