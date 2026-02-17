// src/shared/components/GlowOrb.jsx

export function GlowOrb({ color = '#b08cff', size = 300, top, left, right, bottom }) {
  return (
    <div
      style={{
        position: 'fixed', width: size, height: size, borderRadius: '50%',
        background: `radial-gradient(circle, ${color}22 0%, transparent 70%)`,
        filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0,
        top, left, right, bottom,
      }}
    />
  );
}
