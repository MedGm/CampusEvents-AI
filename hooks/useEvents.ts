import { useState, useCallback } from 'react';
import { CampusEvent } from '@/types/event';
import { getAllEvents, getEventById } from '@/database/events';

type AsyncState<T> = { loading: boolean; error: string | null; data: T | null };

export function useEvents() {
  const [state, setState] = useState<AsyncState<CampusEvent[]>>({
    loading: false, error: null, data: null,
  });

  const fetch = useCallback(async () => {
    setState({ loading: true, error: null, data: null });
    try {
      const data = await getAllEvents();
      setState({ loading: false, error: null, data });
    } catch (e) {
      setState({ loading: false, error: String(e), data: null });
    }
  }, []);

  return { ...state, fetch };
}

export function useEventDetail(id: string) {
  const [state, setState] = useState<AsyncState<CampusEvent>>({
    loading: false, error: null, data: null,
  });

  const fetch = useCallback(async () => {
    setState({ loading: true, error: null, data: null });
    try {
      const data = await getEventById(id);
      setState({ loading: false, error: null, data });
    } catch (e) {
      setState({ loading: false, error: String(e), data: null });
    }
  }, [id]);

  return { ...state, fetch };
}
