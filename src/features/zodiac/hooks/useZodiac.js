// src/features/zodiac/hooks/useZodiac.js
import { useState, useCallback } from 'react';
import { prompts } from '../../../shared/services/aiService';
import { useApp } from '../../../shared/context/AppContext';

export function useZodiac() {
  const { profileContext } = useApp();
  const [selectedSign, setSelectedSign] = useState(null);
  const [horoscope, setHoroscope] = useState(null);
  const [loading, setLoading] = useState(false);

  const selectSign = useCallback((sign) => {
    setSelectedSign(sign);
    setHoroscope(null);
  }, []);

  const clearSign = useCallback(() => {
    setSelectedSign(null);
    setHoroscope(null);
  }, []);

  const getDailyHoroscope = useCallback(async () => {
    if (!selectedSign) return;
    setLoading(true);
    const res = await prompts.dailyHoroscope(selectedSign.name, profileContext);
    setHoroscope(res);
    setLoading(false);
  }, [selectedSign, profileContext]);

  return { selectedSign, horoscope, loading, selectSign, clearSign, getDailyHoroscope };
}
