// src/features/planets/hooks/usePlanets.js
import { useState, useCallback } from 'react';
import { prompts } from '../../../shared/services/aiService';
import { useApp } from '../../../shared/context/AppContext';

export function usePlanets() {
  const { state, profileContext } = useApp();
  const [activePlanet, setActivePlanet] = useState(null);
  const [reading, setReading] = useState(null);
  const [loading, setLoading] = useState(false);

  const togglePlanet = useCallback(async (planet) => {
    // Toggle off
    if (activePlanet?.name === planet.name) {
      setActivePlanet(null);
      setReading(null);
      return;
    }

    setActivePlanet(planet);
    setReading(null);

    if (!state.profileSaved) {
      setReading('⚠️ Kişisel gezegen yorumunuz için önce Profilim sayfasından bilgilerinizi kaydedin.');
      return;
    }

    setLoading(true);
    const res = await prompts.planetReading(planet, profileContext);
    setReading(res);
    setLoading(false);
  }, [activePlanet, state.profileSaved, profileContext]);

  return { activePlanet, reading, loading, togglePlanet };
}
