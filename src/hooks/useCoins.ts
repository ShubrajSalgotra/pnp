import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getPracticeStats } from '../services/practiceService';

const COINS_KEY = 'pnp_practice_coins';

const cached = () => {
  try {
    const value = parseInt(localStorage.getItem(COINS_KEY) || '', 10);
    return Number.isFinite(value) && value >= 0 ? value : 0;
  } catch {
    return 0;
  }
};

/** The coins a player has earned solving Practice puzzles; they unlock boards. */
export function useCoins(): number {
  const { currentUser } = useAuth();
  const [coins, setCoins] = useState(cached);

  useEffect(() => {
    if (!currentUser?.id) return undefined;
    let cancelled = false;
    getPracticeStats(currentUser.id)
      .then((stats) => {
        if (cancelled || typeof stats.points !== 'number') return;
        setCoins(stats.points);
        try {
          localStorage.setItem(COINS_KEY, String(stats.points));
        } catch {
          /* ignore */
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [currentUser?.id]);

  return coins;
}
