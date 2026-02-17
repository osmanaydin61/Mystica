// src/features/tarot/components/TarotCard.jsx
import { fonts, colors } from '../../../shared/styles/theme';

export function TarotCard({ card, revealed, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        width: '100%', aspectRatio: '2/3', borderRadius: 16, cursor: 'pointer',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        border: `2px solid ${revealed ? colors.accent.gold : colors.border.default}`,
        background: revealed
          ? 'linear-gradient(145deg, #1a0f3a, #2d1b69)'
          : 'linear-gradient(145deg, #150d35, #0d0a20)',
        transition: 'all 0.6s',
        boxShadow: revealed ? `0 0 30px ${colors.accent.goldDim}` : 'none',
        padding: 12, textAlign: 'center',
      }}
    >
      {revealed ? (
        <>
          <div style={{ fontSize: 28, color: colors.accent.gold, marginBottom: 6 }}>{card.icon}</div>
          <div style={{ fontSize: 12, color: colors.accent.gold, fontWeight: 600 }}>{card.number}</div>
          <div style={{ fontSize: 14, color: '#e8d5ff', fontWeight: 500, marginBottom: 6 }}>{card.name}</div>
          <div style={{ fontSize: 10, color: colors.text.secondary, lineHeight: 1.4, fontFamily: fonts.body }}>
            {card.meaning}
          </div>
        </>
      ) : (
        <>
          <div style={{ fontSize: 36, color: colors.border.glow }}>✦</div>
          <div style={{ fontSize: 11, color: colors.text.dim, fontFamily: fonts.body }}>Dokunarak Aç</div>
        </>
      )}
    </div>
  );
}
