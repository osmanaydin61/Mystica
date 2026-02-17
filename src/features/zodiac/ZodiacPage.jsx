// src/features/zodiac/ZodiacPage.jsx
import { PageHeader, Button, AiResult } from '../../shared/components';
import { ZODIAC_SIGNS } from '../../shared/constants';
import { baseCard, fonts, colors } from '../../shared/styles/theme';
import { useZodiac } from './hooks/useZodiac';

function ZodiacGrid({ onSelect }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
      {ZODIAC_SIGNS.map((sign) => (
        <div
          key={sign.name}
          onClick={() => onSelect(sign)}
          style={{
            padding: '16px 8px', borderRadius: 16, textAlign: 'center', cursor: 'pointer',
            border: `1px solid ${colors.border.subtle}`, background: colors.bg.cardDark,
            transition: 'all 0.3s',
          }}
        >
          <div style={{ fontSize: 28 }}>{sign.symbol}</div>
          <div style={{ fontSize: 13, color: colors.accent.purpleLight, marginTop: 4, fontWeight: 500 }}>{sign.name}</div>
          <div style={{ fontSize: 10, color: colors.text.muted, fontFamily: fonts.body, marginTop: 2 }}>{sign.date}</div>
        </div>
      ))}
    </div>
  );
}

function ZodiacDetail({ sign, horoscope, loading, onBack, onGetHoroscope }) {
  return (
    <>
      <Button variant="secondary" onClick={onBack}>← Tüm Burçlar</Button>

      <div style={{ ...baseCard, textAlign: 'center', marginTop: 12 }}>
        <div style={{ fontSize: 52 }}>{sign.symbol}</div>
        <h2 style={{ fontSize: 26, color: colors.accent.purpleLight, margin: '8px 0 4px' }}>{sign.name}</h2>
        <div style={{ fontSize: 13, color: colors.text.muted, fontFamily: fonts.body }}>{sign.date}</div>
      </div>

      <div style={baseCard}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[{ label: 'Element', value: sign.element }, { label: 'Yönetici Gezegen', value: sign.planet }].map((f) => (
            <div key={f.label} style={{ padding: 12, borderRadius: 12, background: colors.bg.input, textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: colors.text.muted, fontFamily: fonts.body, marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>
                {f.label}
              </div>
              <div style={{ fontSize: 14, color: colors.accent.purpleLight, fontFamily: fonts.body }}>{f.value}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.7, color: colors.text.secondary, fontFamily: fonts.body, marginTop: 12 }}>
          <span style={{ color: colors.accent.purple, fontWeight: 500 }}>Özellikler: </span>{sign.traits}
        </div>
      </div>

      <Button onClick={onGetHoroscope} loading={loading} loadingText="⭐ Yıldızlar Okunuyor" style={{ marginTop: 4 }}>
        🤖 Günlük Yorum Al
      </Button>

      <AiResult>{horoscope}</AiResult>
    </>
  );
}

export function ZodiacPage() {
  const { selectedSign, horoscope, loading, selectSign, clearSign, getDailyHoroscope } = useZodiac();

  return (
    <>
      <PageHeader icon="⭐" title="Burçlar" subtitle="12 Burç ve Özellikleri" />

      {!selectedSign ? (
        <ZodiacGrid onSelect={selectSign} />
      ) : (
        <ZodiacDetail
          sign={selectedSign}
          horoscope={horoscope}
          loading={loading}
          onBack={clearSign}
          onGetHoroscope={getDailyHoroscope}
        />
      )}
    </>
  );
}
