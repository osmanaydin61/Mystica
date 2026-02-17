// src/features/planets/PlanetsPage.jsx
import { PageHeader, Button } from '../../shared/components';
import { PLANETS } from '../../shared/constants';
import { baseCard, fonts, colors } from '../../shared/styles/theme';
import { useApp } from '../../shared/context/AppContext';
import { PlanetCard } from './components/PlanetCard';
import { usePlanets } from './hooks/usePlanets';

export function PlanetsPage() {
  const { state, actions } = useApp();
  const { activePlanet, reading, loading, togglePlanet } = usePlanets();

  return (
    <>
      <PageHeader icon="🪐" title="Gezegenler" subtitle="Kozmik Etkilerin Haritası" />

      {/* Profile CTA */}
      {!state.profileSaved && (
        <div style={{ ...baseCard, textAlign: 'center', border: '1px dashed #7c3aed55', marginBottom: 20 }}>
          <div style={{ fontSize: 20, marginBottom: 8 }}>💡</div>
          <div style={{ fontSize: 14, color: colors.accent.purple, fontFamily: fonts.body }}>
            Gezegenlerin sana özel etkilerini görmek için önce profilini oluştur!
          </div>
          <Button variant="secondary" onClick={() => actions.setPage('profile')}>
            Profilimi Oluştur →
          </Button>
        </div>
      )}

      {/* Profile Info Bar */}
      {state.profileSaved && state.userSign && (
        <div style={{ ...baseCard, textAlign: 'center', padding: 16, marginBottom: 20 }}>
          <div style={{ fontSize: 13, color: colors.accent.purple, fontFamily: fonts.body }}>
            {state.userSign.symbol} {state.profile.name} • {state.userSign.name} Burcu
          </div>
          <div style={{ fontSize: 11, color: colors.text.muted, fontFamily: fonts.body, marginTop: 4 }}>
            Bir gezegene dokunarak kişisel etkilerini keşfet
          </div>
        </div>
      )}

      {/* Planet List */}
      {PLANETS.map((planet) => (
        <PlanetCard
          key={planet.name}
          planet={planet}
          isActive={activePlanet?.name === planet.name}
          reading={activePlanet?.name === planet.name ? reading : null}
          loading={activePlanet?.name === planet.name ? loading : false}
          onClick={() => togglePlanet(planet)}
        />
      ))}

      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(-10px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.1)} }
      `}</style>
    </>
  );
}
