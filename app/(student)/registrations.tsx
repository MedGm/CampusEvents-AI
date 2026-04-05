import { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { router, Stack } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useRegistrations } from '@/hooks/useRegistrations';
import { getEventById } from '@/database/events';
import { CampusEvent } from '@/types/event';
import EventCard from '@/components/events/EventCard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { formatDateTime } from '@/utils/date';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function RegistrationsScreen() {
  const { session } = useAuth();
  const userId = session!.userId;
  const { registrations, loading, error, fetch, cancel } = useRegistrations(userId);
  const [events, setEvents] = useState<Map<string, CampusEvent>>(new Map());

  useEffect(() => { fetch(); }, [fetch]);

  useEffect(() => {
    async function loadEvents() {
      const map = new Map<string, CampusEvent>();
      for (const reg of registrations) {
        const e = await getEventById(reg.eventId);
        if (e) map.set(reg.eventId, e);
      }
      setEvents(map);
    }
    loadEvents();
  }, [registrations]);

  async function handleCancel(eventId: string) {
    await cancel(eventId);
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Mes inscriptions' }} />
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Mes inscriptions</Text>
          <Text style={styles.heroSubtitle}>Suivez les événements auxquels vous participez déjà.</Text>
          <Text style={styles.heroCount}>{registrations.length} inscription{registrations.length > 1 ? 's' : ''}</Text>
        </View>
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
        )}
        {!loading && error && <ErrorState message={error} onRetry={fetch} />}
        {!loading && !error && registrations.length === 0 && (
          <EmptyState message="Aucune inscription. Trouvez des événements dans le catalogue." />
        )}
        {!loading && !error && registrations.length > 0 && (
          <FlatList
            data={registrations}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => {
              const event = events.get(item.eventId);
              if (!event) return null;
              return (
                <View>
                  <EventCard
                    event={event}
                    onPress={() => router.push(`/(student)/events/${event.id}`)}
                  />
                  <Text style={styles.regDate}>
                    Inscrit le {formatDateTime(item.registeredAt)}
                  </Text>
                </View>
              );
            }}
          />
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  hero: {
    backgroundColor: COLORS.surface,
    margin: 12,
    marginBottom: 4,
    borderRadius: RADII.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  heroTitle: { fontSize: 20, fontWeight: '800', color: COLORS.ink },
  heroSubtitle: { fontSize: 13, color: COLORS.muted, marginTop: 4, lineHeight: 19 },
  heroCount: { fontSize: 12, color: COLORS.accentInk, marginTop: 10, fontWeight: '700' },
  list: { padding: 12 },
  regDate: { fontSize: 11, color: '#9CA3AF', marginTop: -6, marginBottom: 10, paddingLeft: 14 },
});
