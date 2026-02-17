// src/shared/styles/theme.js
// ─── MYSTİCA Design Tokens ───

export const colors = {
  bg: {
    primary: '#0a0a1a',
    secondary: '#0d0b2e',
    tertiary: '#150d35',
    card: '#1a1040',
    cardDark: '#0f0a25',
    input: '#0d0a20',
  },
  text: {
    primary: '#e8e0f0',
    secondary: '#a899c0',
    muted: '#7a6a9a',
    dim: '#5a4a7a',
    dark: '#3a2a5a',
  },
  accent: {
    purple: '#c9a0ff',
    purpleLight: '#d4b8ff',
    purpleDark: '#7c3aed',
    purpleSoft: '#c084fc',
    gold: '#ffd700',
    goldDim: '#ffd70033',
  },
  border: {
    default: '#2a1f55',
    active: '#c9a0ff',
    subtle: '#1a1040',
    glow: '#3a2a6a',
  },
  element: {
    fire: '#FF4444',
    earth: '#4CAF50',
    air: '#FFD700',
    water: '#90CAF9',
  },
};

export const fonts = {
  display: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
  body: "'DM Sans', sans-serif",
};

export const googleFontsUrl =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Sans:wght@400;500;600&display=swap';

// ─── Shared Style Factories ───

export const baseCard = {
  background: `linear-gradient(135deg, ${colors.bg.card} 0%, ${colors.bg.cardDark} 100%)`,
  border: `1px solid ${colors.border.default}`,
  borderRadius: 20,
  padding: 24,
  marginBottom: 16,
};

export const baseInput = {
  width: '100%',
  padding: '14px 18px',
  borderRadius: 14,
  border: `1px solid ${colors.border.default}`,
  background: colors.bg.input,
  color: colors.text.primary,
  fontSize: 14,
  fontFamily: fonts.body,
  outline: 'none',
  boxSizing: 'border-box',
  marginBottom: 10,
};

export const baseTextarea = {
  ...baseInput,
  minHeight: 100,
  resize: 'vertical',
  marginBottom: 8,
};

export const baseLabel = {
  fontSize: 12,
  color: colors.text.muted,
  fontFamily: fonts.body,
  letterSpacing: 1,
  textTransform: 'uppercase',
  marginBottom: 8,
  display: 'block',
};

export const baseBadge = {
  display: 'inline-block',
  padding: '4px 10px',
  borderRadius: 8,
  background: `${colors.accent.purpleDark}33`,
  color: colors.accent.purpleSoft,
  fontSize: 11,
  fontFamily: fonts.body,
  marginBottom: 8,
};

export const baseButton = (variant = 'primary') => ({
  padding: '14px 28px',
  borderRadius: 14,
  border: 'none',
  cursor: 'pointer',
  fontSize: 14,
  fontFamily: fonts.body,
  fontWeight: 500,
  letterSpacing: 1,
  width: '100%',
  marginTop: 12,
  transition: 'all 0.3s',
  ...(variant === 'primary'
    ? {
        background: `linear-gradient(135deg, ${colors.accent.purpleDark}, ${colors.accent.purpleSoft})`,
        color: '#fff',
        boxShadow: `0 4px 24px ${colors.accent.purpleDark}44`,
      }
    : {
        background: 'transparent',
        border: `1px solid ${colors.border.glow}`,
        color: colors.accent.purple,
      }),
});

export const baseChip = (active) => ({
  padding: '8px 14px',
  borderRadius: 12,
  cursor: 'pointer',
  border: `1px solid ${active ? colors.border.active : colors.border.default}`,
  background: active ? `${colors.accent.purpleDark}33` : colors.bg.input,
  color: active ? colors.text.primary : colors.text.muted,
  fontSize: 13,
  fontFamily: fonts.body,
  transition: 'all 0.2s',
});
