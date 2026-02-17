// src/features/planets/components/PlanetCard.jsx
import { fonts, colors } from '../../../shared/styles/theme';
import { LoadingDots } from '../../../shared/components';

export function PlanetCard({ planet, isActive, reading, loading, onClick }) {
  const c = planet.color;

  return (
    <div>
      {/* Planet Row */}
      <div
        onClick={onClick}
        style={{
          padding: 20, borderRadius: 16, cursor: 'pointer',
          border: `1px solid ${isActive ? c : c + '33'}`,
          background: isActive ? `linear-gradient(135deg, ${c}22, #0f0a25)` : `linear-gradient(135deg, ${c}11, #0f0a25)`,
          marginBottom: isActive ? 4 : 12, transition: 'all 0.3s',
          boxShadow: isActive ? `0 0 20px ${c}22` : 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
            background: `radial-gradient(circle at 35% 35%, ${c}, ${c}44)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, boxShadow: `0 0 20px ${c}33`,
          }}>
            {planet.symbol}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, color: colors.accent.purpleLight, fontWeight: 500 }}>{planet.name}</div>
            <div style={{ fontSize: 12, color: '#8a7aaa', fontFamily: fonts.body }}>{planet.desc}</div>
          </div>
          <div style={{ fontSize: 18, color: isActive ? c : colors.border.glow, transition: 'all 0.3s' }}>
            {isActive ? '▾' : '▸'}
          </div>
        </div>
      </div>

      {/* Expanded Reading */}
      {isActive && (
        <div style={{
          background: `linear-gradient(135deg, ${c}08, #0f0a2588)`,
          border: `1px solid ${c}33`, borderRadius: 16,
          padding: 20, marginBottom: 16, animation: 'fadeIn 0.4s ease',
        }}>
          {loading && !reading ? (
            <div style={{ textAlign: 'center', padding: 30 }}>
              <div style={{
                width: 60, height: 60, borderRadius: '50%', margin: '0 auto 16px',
                background: `radial-gradient(circle, ${c}44, transparent)`,
                animation: 'pulse 1.5s infinite',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
              }}>
                {planet.symbol}
              </div>
              <div style={{ color: c, fontSize: 14, fontFamily: fonts.body }}>
                {planet.name} etkileriniz hesaplanıyor<LoadingDots />
              </div>
            </div>
          ) : reading ? (
            <div style={{ whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: 1.8, color: '#c9b8e0', fontFamily: fonts.body }}>
              {reading}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
