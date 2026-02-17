// src/shared/components/PageHeader.jsx
import { fonts } from '../styles/theme';

export function PageHeader({ icon, title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', padding: '40px 0 20px' }}>
      <div style={{ fontSize: 40, marginBottom: 8 }}>{icon}</div>
      <h1
        style={{
          fontSize: 26, fontWeight: 300, letterSpacing: 6, marginBottom: 4,
          background: 'linear-gradient(135deg, #c9a0ff 0%, #ffd700 50%, #c9a0ff 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}
      >
        {title}
      </h1>
      <p style={{ fontSize: 13, color: '#8a7aaa', letterSpacing: 4, textTransform: 'uppercase', fontFamily: fonts.body }}>
        {subtitle}
      </p>
    </div>
  );
}
