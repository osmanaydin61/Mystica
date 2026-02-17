// src/features/tarot/hooks/useTarot.js
import { useState, useCallback } from 'react';
import { TAROT_CARDS } from '../../../shared/constants';
import { prompts } from '../../../shared/services/aiService';
import { useApp } from '../../../shared/context/AppContext';

export function useTarot() {
  const { profileContext } = useApp();
  const [cards, setCards] = useState([]);
  const [revealed, setRevealed] = useState([false, false, false]);
  const [reading, setReading] = useState(null);
  const [loading, setLoading] = useState(false);

  const drawCards = useCallback(() => {
    const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5);
    setCards(shuffled.slice(0, 3));
    setRevealed([false, false, false]);
    setReading(null);
  }, []);

  const revealCard = useCallback((index) => {
    setRevealed((prev) => {
      const next = [...prev];
      next[index] = true;
      return next;
    });
  }, []);

  const allRevealed = revealed.every(Boolean) && cards.length > 0;

  const getReading = useCallback(async () => {
    if (!cards.length) return;
    setLoading(true);
    const cardNames = cards.map((c) => c.name).join(', ');
    const result = await prompts.tarot(cardNames, profileContext);
    setReading(result);
    setLoading(false);
  }, [cards, profileContext]);

  return { cards, revealed, reading, loading, drawCards, revealCard, allRevealed, getReading };
}
