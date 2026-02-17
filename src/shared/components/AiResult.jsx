// src/shared/components/AiResult.jsx
import { fonts, colors } from '../styles/theme';

export function AiResult({ children, title }) {
  if (!children) return null;
  return (
    <div
      style={{
        background: `linear-gradient(135deg, #1a0f3a, ${colors.bg.cardDark})`,
        border: `1px solid ${colors.border.glow}`,
        borderRadius: 16, padding: 20, marginTop: 16,
        whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: 1.8,
        color: '#c9b8e0', fontFamily: fonts.body,
      }}
    >
      {title && (
        <div style={{ fontSize: 16, color: colors.accent.gold, marginBottom: 12, fontWeight: 500, textAlign: 'center' }}>
          {title}
        </div>
      )}
      {children}
    </div>
  );
}
