import React, { useEffect } from 'react';

export default function Toast({ visible, message, onClose }) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div
      className="animate-slide-up"
      style={{
        position: 'fixed',
        bottom: 24,
        right: 32,
        background: '#2D3A1E',
        border: '1px solid #C8A96E',
        borderRadius: 8,
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        zIndex: 50,
        boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
      }}
    >
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#E4C98A' }} />
      <span style={{ fontSize: 14, fontWeight: 500, color: '#F5F0E8', fontFamily: '"DM Sans", sans-serif' }}>{message}</span>
      <button
        onClick={onClose}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#E4C98A', marginLeft: 16, fontSize: 16 }}
      >
        ×
      </button>
    </div>
  );
}
