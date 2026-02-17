// src/shared/components/SplashScreen.jsx
import { useState, useEffect } from 'react';
import { StarField } from './StarField';

export function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 800);
    }, 2500);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'linear-gradient(165deg, #0a0a1a, #150d35)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        opacity: visible ? 1 : 0, pointerEvents: visible ? 'all' : 'none',
        transition: 'opacity 0.8s',
      }}
    >
      <StarField />
      <div style={{ fontSize: 72, marginBottom: 16, animation: 'pulse 2s infinite' }}>🔮</div>
      <div
        style={{
          fontSize: 38, fontWeight: 300, letterSpacing: 6,
          background: 'linear-gradient(135deg, #c9a0ff 0%, #ffd700 50%, #c9a0ff 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}
      >
        MYSTİCA
      </div>
      <div style={{ fontSize: 13, color: '#8a7aaa', letterSpacing: 4, textTransform: 'uppercase', marginTop: 8 }}>
        Yıldızların Rehberliğinde
      </div>
      <div
        style={{
          marginTop: 30, width: 40, height: 3, borderRadius: 2,
          background: 'linear-gradient(90deg, #c9a0ff, #ffd700)',
          animation: 'shimmer 1.5s infinite',
        }}
      />
      <style>{`
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
        @keyframes shimmer { 0%{opacity:0.3;width:40px} 50%{opacity:1;width:80px} 100%{opacity:0.3;width:40px} }
      `}</style>
    </div>
  );
}
