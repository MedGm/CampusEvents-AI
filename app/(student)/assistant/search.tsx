import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useEvents } from '@/hooks/useEvents';
import { useAISearch } from '@/hooks/useAssistant';
import AIQueryInput from '@/components/assistant/AIQueryInput';
import AIResultCard from '@/components/assistant/AIResultCard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { CampusEvent } from '@/types/event';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function AISearchScreen() {
  const { session } = useAuth();
  const { data: events, fetch: fetchEvents } = useEvents();
  const [query, setQuery] = useState('');
  const { loading, error, result, search } = useAISearch(session!.userId, events ?? []);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  function handleSearch() {
    if (!query.trim()) return;
    search(query.trim());
  }

  // Map result event IDs back to full event objects
  const eventMap = new Map<string, CampusEvent>((events ?? []).map((e) => [e.id, e]));

  return (
    <>
      <Stack.Screen options={{ title: 'Recherche intelligente' }} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Recherche intelligente</Text>
          <Text style={styles.hint}>
            Décrivez ce que vous recherchez en langage naturel, par exemple : "un atelier sur l'IA ce week-end" ou "quelque chose pour booster ma carrière en data".
          </Text>
        </View>

        <AIQueryInput
          value={query}
          onChange={setQuery}
          onSubmit={handleSearch}
          loading={loading}
          placeholder="Ex : un atelier pratique sur le machine learning..."
        />

        {error && (
          <ErrorState
            message={`Erreur : ${error}`}
            onRetry={handleSearch}
          />
        )}

        {!loading && !error && result && result.results.length === 0 && (
          <EmptyState message="Aucun événement ne correspond à votre recherche." />
        )}

        {!loading && !error && result && result.results.length > 0 && (
          <View style={styles.results}>
            <Text style={styles.resultCount}>
              {result.results.length} résultat{result.results.length > 1 ? 's' : ''}
            </Text>
            {result.results.map(({ eventId, reason }) => {
              const event = eventMap.get(eventId);
              if (!event) return null;
              return (
                <AIResultCard key={eventId} event={event} reason={reason} />
              );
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
  results: { marginTop: 20 },
  resultCount: { fontSize: 13, color: COLORS.muted, marginBottom: 10, fontWeight: '700' },
});
