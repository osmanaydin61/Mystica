// src/features/profile/hooks/useProfileAnalysis.js
import { useState, useCallback } from 'react';
import { prompts } from '../../../shared/services/aiService';
import { useApp } from '../../../shared/context/AppContext';

export function useProfileAnalysis() {
  const { actions, profileContext } = useApp();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const saveAndAnalyze = useCallback(async () => {
    actions.saveProfile();
    setLoading(true);
    setAnalysis(null);

    // profileContext won't update until next render, so we call with fresh context
    // We wait a tick for state to propagate
    await new Promise((r) => setTimeout(r, 50));

    const result = await prompts.profileAnalysis(profileContext);
    setAnalysis(result);
    setLoading(false);
  }, [actions, profileContext]);

  return { analysis, loading, saveAndAnalyze };
}
