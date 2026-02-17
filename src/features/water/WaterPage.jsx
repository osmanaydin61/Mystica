// src/features/water/WaterPage.jsx
import { PageHeader, ProfileBadge, Button, AiResult } from '../../shared/components';
import { baseCard, baseTextarea } from '../../shared/styles/theme';
import { useWater } from './hooks/useWater';

export function WaterPage() {
  const { question, setQuestion, answer, loading, askWater } = useWater();

  return (
    <>
      <PageHeader icon="💧" title="Su Falı" subtitle="Suyun akışında cevaplar gizli" />
      <ProfileBadge />

      <div style={baseCard}>
        {/* Water Orb Animation */}
        <div style={{ textAlign: 'center', margin: '16px 0 24px' }}>
          <div style={{
            width: 120, height: 120, borderRadius: '50%', margin: '0 auto',
            background: 'radial-gradient(circle at 30% 30%, #4a90d955, #1a1a4a, #0a0a2a)',
            border: '2px solid #4a90d933',
            boxShadow: '0 0 40px #4a90d922, inset 0 0 30px #4a90d911',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'waterPulse 3s infinite', fontSize: 40,
          }}>💧</div>
          <style>{`@keyframes waterPulse { 0%,100%{box-shadow:0 0 40px #4a90d922} 50%{box-shadow:0 0 60px #4a90d944} }`}</style>
        </div>

        <textarea
          style={baseTextarea}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Sorunuzu buraya yazın..."
        />

        <Button onClick={askWater} loading={loading} loadingText="💧 Okunuyor">
          💧 Suya Sor
        </Button>
      </div>

      <AiResult>{answer}</AiResult>
    </>
  );
}
