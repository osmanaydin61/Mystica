// src/shared/components/LoadingDots.jsx
import { useState, useEffect } from 'react';

export function LoadingDots() {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const iv = setInterval(() => setDots((d) => (d.length >= 3 ? '' : d + '.')), 400);
    return () => clearInterval(iv);
  }, []);
  return <span>{dots}</span>;
}
