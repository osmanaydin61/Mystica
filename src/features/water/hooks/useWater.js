// src/features/water/hooks/useWater.js
import { useState, useCallback } from 'react';
import { prompts } from '../../../shared/services/aiService';
import { useApp } from '../../../shared/context/AppContext';

export function useWater() {
  const { profileContext } = useApp();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);

  const askWater = useCallback(async () => {
    if (!question.trim()) return;
    setLoading(true);
    const res = await prompts.water(question, profileContext);
    setAnswer(res);
    setLoading(false);
  }, [question, profileContext]);

  return { question, setQuestion, answer, loading, askWater };
}
