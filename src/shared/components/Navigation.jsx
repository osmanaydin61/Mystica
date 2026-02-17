// src/shared/components/Navigation.jsx
import { fonts, colors } from '../styles/theme';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'tarot', label: 'Tarot' },
  { id: 'coffee', label: 'Kahve' },
  { id: 'water', label: 'Su Falı' },
  { id: 'zodiac', label: 'Burçlar' },
  { id: 'planets', label: 'Gezegenler' },
  { id: 'profile', label: 'Profilim' },
];

export function Navigation() {
  const { state, actions } = useApp();

  return (
    <nav style={{ display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap', padding: '16px 0', marginBottom: 20 }}>
      {NAV_ITEMS.map((item) => {
        const active = state.page === item.id;
        return (
          <button
            key={item.id}
            onClick={() => actions.setPage(item.id)}
            style={{
              padding: '8px 16px', borderRadius: 20,
              border: `1px solid ${active ? colors.border.active : '#2a2050'}`,
              background: active ? 'linear-gradient(135deg, #c9a0ff22, #ffd70011)' : 'transparent',
              color: active ? '#e8d5ff' : colors.text.muted,
              cursor: 'pointer', fontSize: 13,
              fontFamily: fonts.body, letterSpacing: 0.5,
              transition: 'all 0.3s',
            }}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
