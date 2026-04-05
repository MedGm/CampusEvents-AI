import { getDb } from './db';
import { Registration } from '@/types/registration';
import { incrementRegisteredCount, decrementRegisteredCount } from './events';

export async function getRegistrationsByUser(userId: string): Promise<Registration[]> {
  const db = getDb();
  return db.getAllAsync<Registration>(
    'SELECT * FROM registrations WHERE userId = ? ORDER BY registeredAt DESC',
    [userId]
  );
}

export async function isRegistered(userId: string, eventId: string): Promise<boolean> {
  const db = getDb();
  const row = await db.getFirstAsync(
    'SELECT id FROM registrations WHERE userId = ? AND eventId = ?',
    [userId, eventId]
  );
  return row !== null;
}

export async function register(id: string, userId: string, eventId: string): Promise<void> {
  const db = getDb();
  await db.runAsync(
    'INSERT INTO registrations (id, userId, eventId, registeredAt) VALUES (?, ?, ?, ?)',
    [id, userId, eventId, new Date().toISOString()]
  );
  await incrementRegisteredCount(eventId);
}

export async function cancelRegistration(userId: string, eventId: string): Promise<void> {
  const db = getDb();
  await db.runAsync(
    'DELETE FROM registrations WHERE userId = ? AND eventId = ?',
    [userId, eventId]
  );
  await decrementRegisteredCount(eventId);
}
