import React, { useMemo } from 'react';

const PARAMS = [
  { key: 'moisture',     label: 'Moisture Content' },
  { key: 'visualGrade',  label: 'Visual Grade' },
  { key: 'foreignMatter',label: 'Foreign Matter' },
  { key: 'packaging',   label: 'Packaging Condition' },
];

export default function ScoreBreakdownTable({ lot, editMode, currentScores, setCurrentScores }) {
  const handleChange = (key, val) => {
    setCurrentScores(prev => ({ ...prev, [key]: Math.max(0, Math.min(100, Number(val))) }));
  };

  const { finalScore, grade, gradeColor } = useMemo(() => {
    let sum = 0;
    PARAMS.forEach(p => { sum += (currentScores[p.key] || 0) * lot.weights[p.key]; });
    const n = Number(sum.toFixed(1));
    let grade = 'C', gradeColor = '#B91C1C';
    if (n >= 85) { grade = 'A'; gradeColor = '#4A7C45'; }
    else if (n >= 70) { grade = 'B'; gradeColor = '#D97706'; }
    return { finalScore: n, grade, gradeColor };
  }, [currentScores, lot.weights]);

  return (
    <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, overflow: 'hidden', marginBottom: 24 }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th className="th-cell">Parameter</th>
            <th className="th-cell">Field Value</th>
            <th className="th-cell" style={{ textAlign: 'right' }}>Raw Score</th>
            <th className="th-cell" style={{ textAlign: 'right' }}>Weight</th>
            <th className="th-cell" style={{ textAlign: 'right' }}>Weighted</th>
          </tr>
        </thead>
        <tbody>
          {PARAMS.map(p => {
            const raw = currentScores[p.key] || 0;
            const w = lot.weights[p.key];
            return (
              <tr key={p.key} className="tr-hover">
                <td className="td-cell" style={{ fontWeight: 500 }}>{p.label}</td>
                <td className="td-cell" style={{ fontFamily: '"DM Mono", monospace', fontSize: 13, color: '#6B6B5E' }}>{lot.fieldValues[p.key]}</td>
                <td className="td-cell" style={{ textAlign: 'right' }}>
                  {editMode ? (
                    <input
                      type="number" min="0" max="100"
                      value={raw}
                      onChange={e => handleChange(p.key, e.target.value)}
                      style={{ width: 70, textAlign: 'right', padding: '6px 8px', fontFamily: '"DM Mono", monospace', fontSize: 13, border: '1px solid #DDD8CC', borderRadius: 6, outline: 'none' }}
                    />
                  ) : (
                    <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 14, color: '#1C1C1C', fontFeatureSettings: '"tnum"' }}>{raw}/100</span>
                  )}
                </td>
                <td className="td-cell" style={{ textAlign: 'right', fontFamily: '"DM Mono", monospace', fontSize: 13, color: '#6B6B5E' }}>{(w * 100).toFixed(0)}%</td>
                <td className="td-cell" style={{ textAlign: 'right', fontFamily: '"DM Mono", monospace', fontSize: 14, color: '#1C1C1C', fontFeatureSettings: '"tnum"' }}>{(raw * w).toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr style={{ background: '#FAFAF6' }}>
            <td colSpan={5} style={{ padding: '16px 20px', textAlign: 'right', borderTop: '1px solid #DDD8CC' }}>
              <span style={{ fontSize: 12, color: '#6B6B5E', textTransform: 'uppercase', letterSpacing: '0.1em', marginRight: 16 }}>Final Score</span>
              <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 18, fontWeight: 500, color: gradeColor, fontFeatureSettings: '"tnum"' }}>
                {finalScore} / 100 &nbsp;—&nbsp; Grade {grade}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
