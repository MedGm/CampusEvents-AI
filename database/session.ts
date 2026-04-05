import { getDb } from './db';
import { Session } from '@/types/auth';

export async function saveSession(session: Session): Promise<void> {
  const db = getDb();
  await db.runAsync(
    `INSERT OR REPLACE INTO session (userId, role, email, loggedInAt) VALUES (?, ?, ?, ?)`,
    [session.userId, session.role, session.email, session.loggedInAt]
  );
}

export async function loadSession(): Promise<Session | null> {
  const db = getDb();
  return db.getFirstAsync<Session>('SELECT * FROM session LIMIT 1');
}

export async function clearSession(): Promise<void> {
  const db = getDb();
  await db.runAsync('DELETE FROM session');
}
