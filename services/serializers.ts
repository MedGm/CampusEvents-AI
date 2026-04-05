import { CampusEvent } from '@/types/event';

/** Compact event representation for LLM context. Keeps prompt size manageable. */
export interface CompactEvent {
  id: string;
  title: string;
  category: string;
  startDateTime: string;
  locationName: string;
  organizerName: string;
  capacity?: number;
  registeredCount: number;
  tags?: string[];
  description: string; // trimmed to 200 chars
}

export function toCompactEvent(e: CampusEvent): CompactEvent {
  return {
    id: e.id,
    title: e.title,
    category: e.category,
    startDateTime: e.startDateTime,
    locationName: e.locationName,
    organizerName: e.organizerName,
    capacity: e.capacity,
    registeredCount: e.registeredCount,
    tags: e.tags,
    description: e.description.length > 200
      ? e.description.slice(0, 197) + '...'
      : e.description,
  };
}

export function serializeEvents(events: CampusEvent[]): string {
  return JSON.stringify(events.map(toCompactEvent));
}

/** Simple fingerprint of catalog state for cache key generation. */
export function catalogFingerprint(events: CampusEvent[]): string {
  const key = events.map((e) => `${e.id}:${e.title}:${e.registeredCount}`).join('|');
  // Simple hash: sum of char codes mod large prime — good enough for cache invalidation
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) % 1_000_000_007;
  }
  return String(hash);
}
