import { getDb } from './db';
import { CampusEvent, CreateEventInput, UpdateEventInput } from '@/types/event';

function rowToEvent(row: Record<string, unknown>): CampusEvent {
  const e = row as unknown as CampusEvent;
  return {
    ...e,
    tags: row.tags ? JSON.parse(row.tags as string) : undefined,
  };
}

export async function getAllEvents(): Promise<CampusEvent[]> {
  const db = getDb();
  const rows = await db.getAllAsync<Record<string, unknown>>(
    'SELECT * FROM events ORDER BY startDateTime ASC'
  );
  return rows.map(rowToEvent);
}

export async function getEventById(id: string): Promise<CampusEvent | null> {
  const db = getDb();
  const row = await db.getFirstAsync<Record<string, unknown>>(
    'SELECT * FROM events WHERE id = ?',
    [id]
  );
  return row ? rowToEvent(row) : null;
}

export async function createEvent(id: string, input: CreateEventInput): Promise<void> {
  const db = getDb();
  await db.runAsync(
    `INSERT INTO events (id, title, description, category, startDateTime, endDateTime,
      locationName, locationAddress, organizerName, capacity, registeredCount,
      imageUrl, tags, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)`,
    [
      id,
      input.title,
      input.description,
      input.category,
      input.startDateTime,
      input.endDateTime ?? null,
      input.locationName,
      input.locationAddress ?? null,
      input.organizerName,
      input.capacity ?? null,
      input.imageUrl ?? null,
      input.tags ? JSON.stringify(input.tags) : null,
      new Date().toISOString(),
    ]
  );
}

export async function updateEvent(id: string, input: UpdateEventInput): Promise<void> {
  const db = getDb();
  const fields = Object.entries(input)
    .filter(([key]) => key !== 'id')
    .map(([key]) => `${key} = ?`);
  const values: (string | number | null)[] = Object.entries(input)
    .filter(([key]) => key !== 'id')
    .map(([key, val]) => {
      if (key === 'tags') return val ? JSON.stringify(val) : null;
      if (val === undefined) return null;
      return val as string | number | null;
    });

  if (fields.length === 0) return;
  await db.runAsync(
    `UPDATE events SET ${fields.join(', ')} WHERE id = ?`,
    [...values, id] as (string | number | null)[]
  );
}

export async function deleteEvent(id: string): Promise<void> {
  const db = getDb();
  await db.runAsync('DELETE FROM events WHERE id = ?', [id]);
}

export async function incrementRegisteredCount(eventId: string): Promise<void> {
  const db = getDb();
  await db.runAsync(
    'UPDATE events SET registeredCount = registeredCount + 1 WHERE id = ?',
    [eventId]
  );
}

export async function decrementRegisteredCount(eventId: string): Promise<void> {
  const db = getDb();
  await db.runAsync(
    'UPDATE events SET registeredCount = MAX(0, registeredCount - 1) WHERE id = ?',
    [eventId]
  );
}
