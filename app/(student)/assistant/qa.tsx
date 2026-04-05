import { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useEvents } from '@/hooks/useEvents';
import { useAIQA } from '@/hooks/useAssistant';
import AIQueryInput from '@/components/assistant/AIQueryInput';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import { CampusEvent } from '@/types/event';
import { formatDateTime } from '@/utils/date';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function AIQAScreen() {
  const { session } = useAuth();
  const { data: events, fetch: fetchEvents } = useEvents();
  const [question, setQuestion] = useState('');
  const { loading, error, result, ask } = useAIQA(session!.userId, events ?? []);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  function handleAsk() {
    if (!question.trim()) return;
    ask(question.trim());
  }

  const eventMap = new Map<string, CampusEvent>((events ?? []).map((e) => [e.id, e]));

  return (
    <>
      <Stack.Screen options={{ title: 'Questions / Réponses' }} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Questions / Réponses</Text>
          <Text style={styles.hint}>
            Posez n'importe quelle question sur les événements du campus : thèmes, organisateurs, disponibilités, comparaisons…
          </Text>
        </View>

        <AIQueryInput
          value={question}
          onChange={setQuestion}
          onSubmit={handleAsk}
          loading={loading}
          placeholder="Ex : Quels événements sont utiles pour une carrière en data science ?"
          submitLabel="Poser la question"
        />

        {error && <ErrorState message={`Erreur : ${error}`} onRetry={handleAsk} />}

        {!loading && !error && result && (
          <View style={styles.results}>
            {/* Answer block */}
            <View style={styles.answerBox}>
              <Text style={styles.answerLabel}>Réponse</Text>
              <Text style={styles.answerText}>{result.answer}</Text>
            </View>

            {/* Referenced events */}
            {result.relevantEventIds.length > 0 && (
              <View style={styles.refsSection}>
                <Text style={styles.refsTitle}>Événements mentionnés</Text>
                {result.relevantEventIds.map((eid) => {
                  const event = eventMap.get(eid);
                  if (!event) return null;
                  return (
                    <TouchableOpacity
                      key={eid}
                      style={styles.refCard}
                      onPress={() => router.push(`/(student)/events/${eid}`)}
                      activeOpacity={0.8}
                    >
                      <View style={styles.refHeader}>
                        <View style={styles.catBadge}>
                          <Text style={styles.catText}>{event.category}</Text>
                        </View>
                        <Text style={styles.refTitle} numberOfLines={2}>{event.title}</Text>
                      </View>
                      <Text style={styles.refMeta}>{formatDateTime(event.startDateTime)} · {event.locationName}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            {result.relevantEventIds.length === 0 && (
              <Text style={styles.noRefs}>Aucun événement spécifique mentionné.</Text>
            )}
          </View>
        )}

        {!loading && !error && !result && (
          <EmptyState message="Posez une question pour commencer." />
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
  answerBox: {
    backgroundColor: COLORS.warningSoft,
    borderRadius: RADII.md,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.warning,
    marginBottom: 20,
  },
  answerLabel: { fontSize: 12, fontWeight: '800', color: COLORS.warning, marginBottom: 6 },
  answerText: { fontSize: 15, color: COLORS.text, lineHeight: 22 },
  refsSection: { gap: 10 },
  refsTitle: { fontSize: 13, fontWeight: '800', color: COLORS.text, marginBottom: 4 },
  refCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  refHeader: { marginBottom: 4 },
  catBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.warningSoft,
    borderRadius: RADII.pill,
    paddingHorizontal: 6,
    paddingVertical: 4,
    marginBottom: 4,
  },
  catText: { fontSize: 11, color: COLORS.warning, fontWeight: '700' },
  refTitle: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  refMeta: { fontSize: 12, color: COLORS.muted },
  noRefs: { fontSize: 13, color: COLORS.muted, marginTop: 4 },
});
