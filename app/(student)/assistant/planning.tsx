import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useEvents } from '@/hooks/useEvents';
import { useAIPlanning } from '@/hooks/useAssistant';
import AIQueryInput from '@/components/assistant/AIQueryInput';
import AIResultCard from '@/components/assistant/AIResultCard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { CampusEvent } from '@/types/event';
import { isPast } from '@/utils/date';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function AIPlanningScreen() {
  const { session } = useAuth();
  const { data: events, fetch: fetchEvents } = useEvents();
  const [constraints, setConstraints] = useState('');

  const upcomingEvents = (events ?? []).filter((e) => !isPast(e.startDateTime));
  const { loading, error, result, plan } = useAIPlanning(session!.userId, upcomingEvents);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  function handlePlan() {
    if (!constraints.trim()) return;
    plan(constraints.trim());
  }

  const eventMap = new Map<string, CampusEvent>((events ?? []).map((e) => [e.id, e]));

  return (
    <>
      <Stack.Screen options={{ title: 'Planification' }} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Planification</Text>
          <Text style={styles.hint}>
            Décrivez vos disponibilités ou contraintes, par exemple : "je suis libre le week-end du 17 mai, je préfère les ateliers pratiques et j'évite les examens".
          </Text>
        </View>

        <AIQueryInput
          value={constraints}
          onChange={setConstraints}
          onSubmit={handlePlan}
          loading={loading}
          placeholder="Ex : disponible les après-midis, intéressé par l'IA et le développement..."
          submitLabel="Créer mon planning"
          multiline
        />

        {error && <ErrorState message={`Erreur : ${error}`} onRetry={handlePlan} />}

        {!loading && !error && result && result.plan.length === 0 && (
          <EmptyState message="Aucun événement ne correspond à vos contraintes." />
        )}

        {!loading && !error && result && result.plan.length > 0 && (
          <View style={styles.results}>
            <Text style={styles.resultCount}>
              {result.plan.length} événement{result.plan.length > 1 ? 's' : ''} planifié{result.plan.length > 1 ? 's' : ''}
            </Text>

            {result.plan.map(({ eventId, suggestedSlot, reason }) => {
              const event = eventMap.get(eventId);
              if (!event) return null;
              return (
                <AIResultCard
                  key={eventId}
                  event={event}
                  reason={reason}
                  slot={suggestedSlot}
                />
              );
            })}

            {result.notes ? (
              <View style={styles.notesBox}>
                <Text style={styles.notesLabel}>Note de l'assistant</Text>
                <Text style={styles.notesText}>{result.notes}</Text>
              </View>
            ) : null}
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
  notesBox: {
    marginTop: 8,
    backgroundColor: COLORS.successSoft,
    borderRadius: RADII.md,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.success,
  },
  notesLabel: { fontSize: 12, fontWeight: '800', color: COLORS.success, marginBottom: 4 },
  notesText: { fontSize: 13, color: COLORS.text, lineHeight: 20 },
});
