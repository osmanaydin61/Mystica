// src/features/profile/ProfilePage.jsx
import { PageHeader, Button, ChipSelector, AiResult } from '../../shared/components';
import {
  RELATIONSHIP_STATUS, LIFE_FOCUS, PERSONALITY_TRAITS,
  MOODS, GENDERS,
} from '../../shared/constants';
import { baseCard, baseInput, baseTextarea, baseLabel, baseBadge, fonts, colors } from '../../shared/styles/theme';
import { useApp } from '../../shared/context/AppContext';
import { useProfileAnalysis } from './hooks/useProfileAnalysis';

function ProfileSummary({ profile, userSign }) {
  return (
    <div style={{ ...baseCard, textAlign: 'center', marginTop: 16 }}>
      <div style={{ fontSize: 56 }}>{userSign.symbol}</div>
      <h2 style={{ fontSize: 26, color: colors.accent.purpleLight, margin: '8px 0 4px' }}>{userSign.name}</h2>
      <div style={{ fontSize: 13, color: colors.text.muted, fontFamily: fonts.body }}>{userSign.date}</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 16 }}>
        {[
          { label: 'Element', value: userSign.element },
          { label: 'Gezegen', value: userSign.planet },
          { label: 'Doğum Saati', value: profile.birthTime || '—' },
        ].map((f) => (
          <div key={f.label} style={{ padding: 12, borderRadius: 12, background: colors.bg.input, textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: colors.text.muted, fontFamily: fonts.body, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>
              {f.label}
            </div>
            <div style={{ fontSize: 14, color: colors.accent.purpleLight, fontFamily: fonts.body }}>{f.value}</div>
          </div>
        ))}
      </div>

      {profile.lifeFocus.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 10, color: colors.text.muted, fontFamily: fonts.body, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
            Odak Noktaların
          </div>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
            {profile.lifeFocus.map((f) => {
              const item = LIFE_FOCUS.find((l) => l.id === f);
              return item ? <span key={f} style={baseBadge}>{item.icon} {item.label}</span> : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProfilePage() {
  const { state, actions } = useApp();
  const { profile, profileSaved, userSign } = state;
  const { analysis, loading, saveAndAnalyze } = useProfileAnalysis();

  const update = (key, value) => actions.updateProfile(key, value);
  const toggle = (key, value) => actions.toggleProfileArray(key, value);

  return (
    <>
      <PageHeader icon="👤" title="Profilim" subtitle="Kozmik Haritanı Oluştur" />

      {/* Basic Info */}
      <div style={baseCard}>
        <div style={{ fontSize: 20, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 12 }}>🌟 Temel Bilgiler</div>
        <span style={baseLabel}>Adınız</span>
        <input style={baseInput} placeholder="Adınızı girin" value={profile.name} onChange={(e) => update('name', e.target.value)} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <span style={baseLabel}>Doğum Tarihi</span>
            <input style={baseInput} type="date" value={profile.birthDate} onChange={(e) => update('birthDate', e.target.value)} />
          </div>
          <div>
            <span style={baseLabel}>Doğum Saati</span>
            <input style={baseInput} type="time" value={profile.birthTime} onChange={(e) => update('birthTime', e.target.value)} />
          </div>
        </div>

        <span style={baseLabel}>Doğum Yeri</span>
        <input style={baseInput} placeholder="Şehir, ülke" value={profile.birthCity} onChange={(e) => update('birthCity', e.target.value)} />

        <span style={baseLabel}>Meslek</span>
        <input style={baseInput} placeholder="Ne iş yapıyorsunuz?" value={profile.occupation} onChange={(e) => update('occupation', e.target.value)} />
      </div>

      {/* Gender */}
      <div style={baseCard}>
        <div style={{ fontSize: 20, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 12 }}>⚤ Cinsiyet</div>
        <ChipSelector items={GENDERS} selected={profile.gender} onSelect={(id) => update('gender', id)} />
      </div>

      {/* Relationship */}
      <div style={baseCard}>
        <div style={{ fontSize: 20, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 12 }}>💕 İlişki Durumu</div>
        <ChipSelector items={RELATIONSHIP_STATUS} selected={profile.relationship} onSelect={(id) => update('relationship', id)} />
      </div>

      {/* Life Focus */}
      <div style={baseCard}>
        <div style={{ fontSize: 20, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 12 }}>🎯 Hayatında Odak Noktaları</div>
        <div style={{ fontSize: 14, color: colors.text.secondary, fontFamily: fonts.body, marginBottom: 12 }}>Birden fazla seçebilirsin</div>
        <ChipSelector items={LIFE_FOCUS} selected={profile.lifeFocus} onSelect={(id) => toggle('lifeFocus', id)} multi />
      </div>

      {/* Personality */}
      <div style={baseCard}>
        <div style={{ fontSize: 20, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 12 }}>🧬 Kişilik Özelliklerin</div>
        <ChipSelector items={PERSONALITY_TRAITS} selected={profile.personalityTraits} onSelect={(id) => toggle('personalityTraits', id)} multi />
      </div>

      {/* Mood & Question */}
      <div style={baseCard}>
        <div style={{ fontSize: 20, fontWeight: 400, color: colors.accent.purpleLight, marginBottom: 12 }}>💭 Ruh Halin & Büyük Sorun</div>
        <span style={baseLabel}>Şu anki ruh halin</span>
        <ChipSelector
          items={MOODS.map((m) => ({ id: m, label: m }))}
          selected={profile.currentMood}
          onSelect={(id) => update('currentMood', id)}
        />
        <span style={{ ...baseLabel, marginTop: 8 }}>Hayatındaki en büyük sorun ne?</span>
        <textarea
          style={baseTextarea}
          value={profile.bigQuestion}
          onChange={(e) => update('bigQuestion', e.target.value)}
          placeholder="Aklındaki en büyük soruyu veya derdini yaz..."
        />
      </div>

      <Button
        onClick={saveAndAnalyze}
        loading={loading}
        loadingText="✨ Kozmik Harita Çıkarılıyor"
        disabled={!profile.name || !profile.birthDate}
      >
        ✦ Profili Kaydet & Analiz Et
      </Button>

      {profileSaved && userSign && <ProfileSummary profile={profile} userSign={userSign} />}
      <AiResult title="🌌 Kozmik Profil Analizin">{analysis}</AiResult>
    </>
  );
}
