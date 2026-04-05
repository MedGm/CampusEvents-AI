import { getDb } from './db';

export async function initDatabase(): Promise<void> {
  const db = getDb();

  await db.execAsync('PRAGMA foreign_keys = ON;');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      startDateTime TEXT NOT NULL,
      endDateTime TEXT,
      locationName TEXT NOT NULL,
      locationAddress TEXT,
      organizerName TEXT NOT NULL,
      capacity INTEGER,
      registeredCount INTEGER NOT NULL DEFAULT 0,
      imageUrl TEXT,
      tags TEXT,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS registrations (
      id TEXT PRIMARY KEY NOT NULL,
      userId TEXT NOT NULL,
      eventId TEXT NOT NULL,
      registeredAt TEXT NOT NULL,
      FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE,
      UNIQUE (userId, eventId)
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id TEXT PRIMARY KEY NOT NULL,
      userId TEXT NOT NULL,
      eventId TEXT NOT NULL,
      savedAt TEXT NOT NULL,
      FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE,
      UNIQUE (userId, eventId)
    );

    CREATE TABLE IF NOT EXISTS llm_results (
      id TEXT PRIMARY KEY NOT NULL,
      userId TEXT NOT NULL,
      feature TEXT NOT NULL,
      inputText TEXT NOT NULL,
      outputText TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS session (
      userId TEXT PRIMARY KEY NOT NULL,
      role TEXT NOT NULL,
      email TEXT NOT NULL,
      loggedInAt TEXT NOT NULL
    );
  `);
}
