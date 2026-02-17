// src/features/tarot/TarotPage.jsx
import { PageHeader, ProfileBadge, Button, AiResult } from '../../shared/components';
import { TAROT_POSITIONS } from '../../shared/constants';
import { fonts } from '../../shared/styles/theme';
import { TarotCard } from './components/TarotCard';
import { useTarot } from './hooks/useTarot';

export function TarotPage() {
  const { cards, revealed, reading, loading, drawCards, revealCard, allRevealed, getReading } = useTarot();

  return (
    <>
      <PageHeader icon="🃏" title="Tarot Falı" subtitle="Kartlarınız ne söylüyor?" />
      <ProfileBadge />
      <Button onClick={drawCards}>✦ Kartları Çek</Button>

      {cards.length > 0 && (
        <>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8, marginBottom: 8 }}>
            {TAROT_POSITIONS.map((label) => (
              <span key={label} style={{ fontSize: 11, color: '#7a6a9a', fontFamily: fonts.body, flex: 1, textAlign: 'center' }}>
                {label}
              </span>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {cards.map((card, i) => (
              <TarotCard key={i} card={card} revealed={revealed[i]} onClick={() => revealCard(i)} />
            ))}
          </div>

          {allRevealed && (
            <Button onClick={getReading} loading={loading} loadingText="✨ AI Yorumluyor" style={{ marginTop: 16 }}>
              🤖 AI ile Detaylı Yorum Al
            </Button>
          )}

          <AiResult>{reading}</AiResult>
        </>
      )}
    </>
  );
}
