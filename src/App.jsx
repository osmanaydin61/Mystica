// src/App.jsx
// ─── MYSTİCA App Shell ───
// Feature-based architecture: her feature kendi klasöründe bağımsız

import { useState } from 'react';
import { AppProvider, useApp } from './shared/context/AppContext';
import { StarField, GlowOrb, Navigation, SplashScreen } from './shared/components';
import { googleFontsUrl, fonts } from './shared/styles/theme';

// Feature Pages
import { HomePage } from './features/home';
import { TarotPage } from './features/tarot';
import { CoffeePage } from './features/coffee';
import { WaterPage } from './features/water';
import { ZodiacPage } from './features/zodiac';
import { PlanetsPage } from './features/planets';
import { ProfilePage } from './features/profile';

// ─── Page Router ───
const PAGE_MAP = {
  home: HomePage,
  tarot: TarotPage,
  coffee: CoffeePage,
  water: WaterPage,
  zodiac: ZodiacPage,
  planets: PlanetsPage,
  profile: ProfilePage,
};

function PageRouter() {
  const { state } = useApp();
  const Page = PAGE_MAP[state.page] || HomePage;
  return <Page />;
}

// ─── App Layout ───
function AppLayout() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(165deg, #0a0a1a 0%, #0d0b2e 30%, #150d35 60%, #0a0a1a 100%)',
      color: '#e8e0f0',
      fontFamily: fonts.display,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <link href={googleFontsUrl} rel="stylesheet" />
      <StarField />
      <GlowOrb color="#7c3aed" size={400} top="-100px" left="-100px" />
      <GlowOrb color="#c084fc" size={300} bottom="100px" right="-80px" />
      <GlowOrb color="#ffd700" size={200} top="40%" left="60%" />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '0 20px 100px', position: 'relative', zIndex: 1 }}>
        <Navigation />
        <PageRouter />

        <div style={{
          textAlign: 'center', padding: '40px 0 20px',
          color: '#3a2a5a', fontSize: 11,
          fontFamily: fonts.body, letterSpacing: 1,
        }}>
          MYSTİCA © 2026 • Yapay Zeka Destekli Fal & Astroloji
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }`}</style>
    </div>
  );
}

// ─── Root App ───
export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <AppProvider>
      {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
      {splashDone && <AppLayout />}
    </AppProvider>
  );
}
