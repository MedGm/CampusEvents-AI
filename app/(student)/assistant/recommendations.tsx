import { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Stack } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useEvents } from '@/hooks/useEvents';
import { useFavorites } from '@/hooks/useFavorites';
import { useRegistrations } from '@/hooks/useRegistrations';
import { useAIRecommendations } from '@/hooks/useAssistant';
import AIResultCard from '@/components/assistant/AIResultCard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { CampusEvent } from '@/types/event';
import { isPast } from '@/utils/date';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function AIRecommendationsScreen() {
  const { session } = useAuth();
  const userId = session!.userId;

  const { data: events, fetch: fetchEvents } = useEvents();
  const { favorites, fetch: fetchFavs } = useFavorites(userId);
  const { registrations, fetch: fetchRegs } = useRegistrations(userId);

  const favoriteEventIds = favorites.map((f) => f.eventId);
  const registeredEventIds = registrations.map((r) => r.eventId);

  // Only send upcoming events to avoid recommending past ones
  const upcomingEvents = (events ?? []).filter((e) => !isPast(e.startDateTime));

  const { loading, error, result, recommend } = useAIRecommendations(
    userId, upcomingEvents, favoriteEventIds, registeredEventIds
  );

  useEffect(() => {
    Promise.all([fetchEvents(), fetchFavs(), fetchRegs()]);
  }, [fetchEvents, fetchFavs, fetchRegs]);

  const eventMap = new Map<string, CampusEvent>((events ?? []).map((e) => [e.id, e]));

  return (
    <>
      <Stack.Screen options={{ title: 'Recommandations' }} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Recommandations</Text>
          <Text style={styles.hint}>
            L'assistant analyse vos favoris et inscriptions pour suggérer des événements qui pourraient vous intéresser.
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={recommend}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" size="small" />
            : <Text style={styles.btnText}>Obtenir des recommandations</Text>
          }
        </TouchableOpacity>

        {error && <ErrorState message={`Erreur : ${error}`} onRetry={recommend} />}

        {!loading && !error && result && result.recommendations.length === 0 && (
          <EmptyState message="Pas assez de données pour recommander des événements. Ajoutez des favoris ou inscrivez-vous à des événements." />
        )}

        {!loading && !error && result && result.recommendations.length > 0 && (
          <View style={styles.results}>
            <Text style={styles.resultCount}>
              {result.recommendations.length} recommandation{result.recommendations.length > 1 ? 's' : ''}
            </Text>
            {result.recommendations.map(({ eventId, reason }) => {
              const event = eventMap.get(eventId);
              if (!event) return null;
              return <AIResultCard key={eventId} event={event} reason={reason} />;
            })}
          </View>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40, backgroundColor: COLORS.background },
  hero: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  heroTitle: { fontSize: 20, fontWeight: '800', color: COLORS.ink, marginBottom: 6 },
  hint: { fontSize: 13, color: COLORS.muted, lineHeight: 20 },
  btn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADII.md,
    paddingVertical: 13, alignItems: 'center', minHeight: 44, justifyContent: 'center',
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  results: { marginTop: 20 },
  resultCount: { fontSize: 13, color: COLORS.muted, marginBottom: 10, fontWeight: '700' },
});
