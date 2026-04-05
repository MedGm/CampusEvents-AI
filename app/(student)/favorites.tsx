import { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { router, Stack } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useFavorites } from '@/hooks/useFavorites';
import { getEventById } from '@/database/events';
import { CampusEvent } from '@/types/event';
import EventCard from '@/components/events/EventCard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function FavoritesScreen() {
  const { session } = useAuth();
  const userId = session!.userId;
  const { favorites, loading, error, fetch } = useFavorites(userId);
  const [events, setEvents] = useState<CampusEvent[]>([]);

  useEffect(() => { fetch(); }, [fetch]);

  useEffect(() => {
    async function loadEvents() {
      const results: CampusEvent[] = [];
      for (const fav of favorites) {
        const e = await getEventById(fav.eventId);
        if (e) results.push(e);
      }
      setEvents(results);
    }
    loadEvents();
  }, [favorites]);

  return (
    <>
      <Stack.Screen options={{ title: 'Mes favoris' }} />
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Mes favoris</Text>
          <Text style={styles.heroSubtitle}>Gardez les événements qui vous intéressent à portée de main.</Text>
          <Text style={styles.heroCount}>{favorites.length} événement{favorites.length > 1 ? 's' : ''} enregistré{favorites.length > 1 ? 's' : ''}</Text>
        </View>
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
        )}
        {!loading && error && <ErrorState message={error} onRetry={fetch} />}
        {!loading && !error && events.length === 0 && (
          <EmptyState message="Aucun favori pour l'instant. Ajoutez des événements depuis le catalogue." />
        )}
        {!loading && !error && events.length > 0 && (
          <FlatList
            data={events}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <EventCard
                event={item}
                onPress={() => router.push(`/(student)/events/${item.id}`)}
              />
            )}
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
});
