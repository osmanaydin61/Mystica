// src/shared/components/ProfileBadge.jsx
import { baseBadge } from '../styles/theme';
import { useApp } from '../context/AppContext';

export function ProfileBadge() {
  const { state } = useApp();
  if (!state.profileSaved) return null;

  return (
    <div style={{ textAlign: 'center', marginBottom: 12 }}>
      <span style={baseBadge}>✨ {state.profile.name} için kişisel yorum</span>
    </div>
  );
}
