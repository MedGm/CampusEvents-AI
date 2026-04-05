import { useMemo, useState } from 'react';
import { CampusEvent, EventCategory } from '@/types/event';

export type PeriodFilter = 'all' | 'upcoming' | 'past';

export function useEventFilters(events: CampusEvent[] | null) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<EventCategory | 'all'>('all');
  const [period, setPeriod] = useState<PeriodFilter>('all');

  const filtered = useMemo(() => {
    if (!events) return [];
    const now = new Date();
    const q = search.trim().toLowerCase();

    return events.filter((e) => {
      if (q && !e.title.toLowerCase().includes(q)) return false;
      if (category !== 'all' && e.category !== category) return false;
      if (period === 'upcoming' && new Date(e.startDateTime) < now) return false;
      if (period === 'past' && new Date(e.startDateTime) >= now) return false;
      return true;
    });
  }, [events, search, category, period]);

  return { search, setSearch, category, setCategory, period, setPeriod, filtered };
}
