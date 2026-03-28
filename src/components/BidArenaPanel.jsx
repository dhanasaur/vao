import React, { useState, useEffect } from 'react';

function fmt(s) {
  if (s <= 0) return '00:00:00';
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return [h, m, sec].map(n => String(n).padStart(2, '0')).join(':');
}

const BUYER_IDS = ['BYR-082','BYR-041','BYR-119','BYR-200','BYR-077','BYR-155','BYR-033','BYR-098'];

export default function BidArenaPanel({ lot, onPause, onEnd }) {
  const [bids, setBids] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(lot?.currentBid || lot?.startPrice || 0);
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    if (!lot || lot.status !== 'Live') return;
    const base = lot.currentBid || lot.startPrice;
    setBids([
      { id: BUYER_IDS[0], amount: (base - 2.5).toFixed(2), qty: '400 kg', time: '12 min ago', isTop: false },
      { id: BUYER_IDS[1], amount: (base - 1.0).toFixed(2), qty: '600 kg', time: '5 min ago',  isTop: false },
      { id: BUYER_IDS[2], amount: base.toFixed(2),          qty: '800 kg', time: 'just now',   isTop: true },
    ]);
    setCurrentPrice(base);

    const tickT = setInterval(() => setTicks(n => n + 1), 1000);
    const bidT  = setInterval(() => {
      setCurrentPrice(prev => {
        const next = prev + (Math.random() * 1.5 + 0.5);
        const newBid = {
          id: BUYER_IDS[Math.floor(Math.random() * BUYER_IDS.length)],
          amount: next.toFixed(2),
          qty: `${(Math.floor(Math.random() * 6) + 2) * 100} kg`,
          time: 'just now',
          isTop: true,
        };
        setBids(prev => {
          const updated = prev.map(b => ({ ...b, isTop: false }));
          return [...updated, newBid].slice(-10);
        });
        return next;
      });
    }, 8000);
    return () => { clearInterval(tickT); clearInterval(bidT); };
  }, [lot]);

  if (!lot) {
    return (
      <div className="card-border" style={{ background: '#FAFAF6', borderRadius: 8, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B6B5E', fontSize: 14 }}>
        Select a live auction to enter Bid Arena
      </div>
    );
  }

  const timeLeft = Math.max(0, lot.endsInSeconds - ticks);
  const reserveMet = currentPrice >= lot.startPrice;

  return (
    <div className="card-border" style={{ background: '#FAFAF6', borderRadius: 8, height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top bar */}
      <div style={{ padding: '24px 28px', borderBottom: '1px solid #DDD8CC', background: '#FDFDFC' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 12, color: '#6B6B5E', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 6 }}>{lot.id}</div>
            <div style={{ fontSize: 24, fontFamily: '"DM Serif Display", serif', color: '#2D3A1E', marginBottom: 4 }}>{lot.crop}</div>
            <div style={{ fontSize: 14, color: '#6B6B5E' }}>{lot.farmer} · {lot.district}</div>
          </div>
          <span style={{ background: '#F5F0E8', color: '#2D3A1E', border: '1px solid #DDD8CC', fontSize: 12, fontWeight: 500, padding: '4px 12px', borderRadius: 999, letterSpacing: '0.06em', textTransform: 'uppercase', fontFamily: '"DM Sans", sans-serif' }}>
            Grade {lot.grade}
          </span>
        </div>
      </div>

      {/* Price display */}
      <div style={{ padding: '24px 28px', borderBottom: '1px solid #DDD8CC' }}>
        <div style={{ fontSize: 12, color: '#6B6B5E', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Current Bid</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 12 }}>
          <span style={{ fontFamily: '"DM Serif Display", serif', fontSize: 44, color: '#B85C38', lineHeight: 1 }}>
            ₹{currentPrice.toFixed(2)}
          </span>
          <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 14, color: '#2D3A1E', background: '#DDD8CC', padding: '2px 8px', borderRadius: 6, fontWeight: 500 }}>/ kg</span>
        </div>
        <div style={{ fontSize: 14, color: '#1C1C1C' }}>
          <span style={{ fontFamily: '"DM Mono", monospace', color: '#4A7C45', fontWeight: 600 }}>{lot.bidders}</span> active bidders · Reserve ₹{lot.startPrice}/kg {reserveMet ? <span style={{ color: '#4A7C45', fontWeight: 500 }}>met ✓</span> : 'pending'}
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: 20, background: '#EEE9DF', borderRadius: 4, height: 6, overflow: 'hidden' }}>
          <div style={{ height: '100%', background: '#4A7C45', width: `${Math.min(100, ((currentPrice - lot.startPrice * 0.9) / (lot.startPrice * 0.4)) * 100)}%`, borderRadius: 4, transition: 'width 500ms ease' }} />
        </div>
      </div>

      {/* Bid feed */}
      {lot.status === 'Live' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#FDFDFC' }}>
          <div style={{ padding: '16px 28px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #EEE9DF' }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#2D3A1E' }}>Bid Record</div>
            <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 14, fontWeight: 500, color: '#B91C1C', background: '#FAFAF6', border: '1px solid #DDD8CC', padding: '4px 12px', borderRadius: 6 }}>{fmt(timeLeft)}</div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
            {bids.map((bid, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '90px 1fr 90px 90px',
                  alignItems: 'center',
                  padding: '12px 28px',
                  background: bid.isTop ? '#F5F0E8' : 'transparent',
                  borderLeft: bid.isTop ? '3px solid #B85C38' : '3px solid transparent',
                  transition: 'background 200ms',
                }}
              >
                <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 12, color: '#6B6B5E' }}>{bid.id}</div>
                <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 16, fontWeight: 500, color: bid.isTop ? '#B85C38' : '#1C1C1C', fontFeatureSettings: '"tnum"' }}>₹ {bid.amount}</div>
                <div style={{ fontSize: 14, color: '#1C1C1C', textAlign: 'right' }}>{bid.qty}</div>
                <div style={{ fontSize: 11, color: '#6B6B5E', textAlign: 'right', textTransform: 'uppercase', letterSpacing: '0.04em', fontFamily: '"DM Mono", monospace' }}>{bid.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div style={{ padding: '20px 28px', borderTop: '1px solid #DDD8CC', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, background: '#FAFAF6' }}>
        <button onClick={onPause} className="btn-ghost" style={{ textAlign: 'center' }}>Pause Auction</button>
        <button onClick={onEnd}   className="btn-primary" style={{ textAlign: 'center' }}>End &amp; Award</button>
        <button className="btn-danger" style={{ textAlign: 'center' }}>Cancel</button>
      </div>
    </div>
  );
}
