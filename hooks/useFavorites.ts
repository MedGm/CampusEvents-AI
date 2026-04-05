import { useState, useCallback } from 'react';
import { generateId } from '@/utils/id';
import { Favorite } from '@/types/favorite';
import { getFavoritesByUser, addFavorite, removeFavorite, isFavorite } from '@/database/favorites';

export function useFavorites(userId: string) {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getFavoritesByUser(userId);
      setFavorites(data);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const toggle = useCallback(async (eventId: string): Promise<void> => {
    const already = await isFavorite(userId, eventId);
    if (already) {
      await removeFavorite(userId, eventId);
    } else {
      await addFavorite(generateId(), userId, eventId);
    }
    await fetch();
  }, [userId, fetch]);

  const checkFavorite = useCallback(
    (eventId: string) => favorites.some((f) => f.eventId === eventId),
    [favorites]
  );

  return { favorites, loading, error, fetch, toggle, checkFavorite };
}
