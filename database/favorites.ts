import { getDb } from './db';
import { Favorite } from '@/types/favorite';

export async function getFavoritesByUser(userId: string): Promise<Favorite[]> {
  const db = getDb();
  return db.getAllAsync<Favorite>(
    'SELECT * FROM favorites WHERE userId = ? ORDER BY savedAt DESC',
    [userId]
  );
}

export async function isFavorite(userId: string, eventId: string): Promise<boolean> {
  const db = getDb();
  const row = await db.getFirstAsync(
    'SELECT id FROM favorites WHERE userId = ? AND eventId = ?',
    [userId, eventId]
  );
  return row !== null;
}

export async function addFavorite(id: string, userId: string, eventId: string): Promise<void> {
  const db = getDb();
  await db.runAsync(
    'INSERT INTO favorites (id, userId, eventId, savedAt) VALUES (?, ?, ?, ?)',
    [id, userId, eventId, new Date().toISOString()]
  );
}

export async function removeFavorite(userId: string, eventId: string): Promise<void> {
  const db = getDb();
  await db.runAsync(
    'DELETE FROM favorites WHERE userId = ? AND eventId = ?',
    [userId, eventId]
  );
}
