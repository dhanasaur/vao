import React, { useState, useEffect } from 'react';

function fmt(s) {
  if (s <= 0) return '00:00:00';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return [h, m, sec].map(n => String(n).padStart(2, '0')).join(':');
}

export default function AuctionWidget({ auctions }) {
  const [ticks, setTicks] = useState(0);
  const liveAuctions = (auctions || []).filter(a => a.status === 'Live').slice(0, 4); // Max 4 for layout

  useEffect(() => {
    const t = setInterval(() => setTicks(n => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="card-border" style={{ background: '#FDFDFC', borderRadius: 8, padding: '24px', flexShrink: 0 }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ fontSize: 20, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E' }}>
          Live Auctions
        </div>
        {liveAuctions.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#B91C1C', borderRadius: 999, padding: '4px 12px' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F5F0E8', display: 'inline-block', animation: 'ping-dot 1.5s ease infinite' }} />
            <span style={{ fontSize: 11, fontFamily: '"DM Mono", monospace', fontWeight: 600, color: '#FDFDFC', letterSpacing: '0.04em' }}>
              {liveAuctions.length} ACTIVE
            </span>
          </div>
        )}
      </div>

      {liveAuctions.length === 0 ? (
        <div style={{ background: '#FAFAF6', border: '1px dashed #DDD8CC', borderRadius: 8, padding: '48px', textAlign: 'center' }}>
          <div style={{ fontSize: 24, color: '#C8A96E', marginBottom: 8 }}>◆</div>
          <div style={{ fontSize: 14, color: '#6B6B5E', fontWeight: 500 }}>No Active Sessions</div>
          <div style={{ fontSize: 12, color: '#DDD8CC', marginTop: 4 }}>Auction events will appear here when they go live.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(4, liveAuctions.length)}, 1fr)`, gap: 16 }}>
          {liveAuctions.map((a) => {
            const timeLeft = Math.max(0, a.endsInSeconds - ticks);
            return (
              <div
                key={a.id}
                style={{
                  background: '#2D3A1E',
                  border: '1px solid #3E5028',
                  borderRadius: 8,
                  padding: '24px 24px',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Top: ID + Crop */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 12, fontFamily: '"DM Mono", monospace', color: '#E4C98A', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 6 }}>{a.id}</div>
                  <div style={{ fontSize: 18, fontWeight: 500, color: '#F5F0E8', fontFamily: '"DM Serif Display", serif', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={a.crop}>{a.crop}</div>
                  <div style={{ fontSize: 13, color: '#DDD8CC', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={`${a.district} · Grade ${a.grade}`}>{a.district} · Grade {a.grade}</div>
                </div>

                {/* Divider */}
                <div style={{ height: 1, background: '#3E5028', margin: 'auto 0 16px' }} />

                {/* Price row */}
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                  <div style={{ minWidth: 0, paddingRight: 8 }}>
                    <div style={{ fontSize: 11, color: '#E4C98A', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>Current Bid</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                      <span style={{ fontFamily: '"DM Serif Display", serif', fontSize: 28, color: '#F5F0E8', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        ₹{a.currentBid.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 11, color: '#E4C98A', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>Time Left</div>
                    <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 15, fontWeight: 500, color: '#B91C1C', background: '#F5F0E8', border: '1px solid #DDD8CC', padding: '4px 8px', borderRadius: 6, display: 'inline-block' }}>
                      {fmt(timeLeft)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
