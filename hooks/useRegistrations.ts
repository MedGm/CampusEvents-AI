import { useState, useCallback } from 'react';
import { generateId } from '@/utils/id';
import { Registration } from '@/types/registration';
import {
  getRegistrationsByUser,
  register,
  cancelRegistration,
  isRegistered,
} from '@/database/registrations';
import { getEventById } from '@/database/events';

export function useRegistrations(userId: string) {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getRegistrationsByUser(userId);
      setRegistrations(data);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const registerForEvent = useCallback(async (eventId: string): Promise<string | null> => {
    const already = await isRegistered(userId, eventId);
    if (already) return 'Déjà inscrit à cet événement.';

    const event = await getEventById(eventId);
    if (!event) return 'Événement introuvable.';
    if (new Date(event.startDateTime) < new Date()) return 'Cet événement est déjà passé.';
    if (event.capacity !== undefined && event.capacity !== null && event.registeredCount >= event.capacity) {
      return 'Cet événement est complet.';
    }

    await register(generateId(), userId, eventId);
    await fetch();
    return null;
  }, [userId, fetch]);

  const cancel = useCallback(async (eventId: string): Promise<void> => {
    await cancelRegistration(userId, eventId);
    await fetch();
  }, [userId, fetch]);

  const checkRegistered = useCallback(
    (eventId: string) => registrations.some((r) => r.eventId === eventId),
    [registrations]
  );

  return { registrations, loading, error, fetch, registerForEvent, cancel, checkRegistered };
}
