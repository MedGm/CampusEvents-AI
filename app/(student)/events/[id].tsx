import { useEffect } from 'react';
import {
  View, Text, ScrollView, ActivityIndicator,
  StyleSheet, TouchableOpacity,
} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEventDetail } from '@/hooks/useEvents';
import { useAuth } from '@/hooks/useAuth';
import { useFavorites } from '@/hooks/useFavorites';
import { useRegistrations } from '@/hooks/useRegistrations';
import ErrorState from '@/components/ui/ErrorState';
import { formatDateTime, isPast } from '@/utils/date';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function StudentEventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useAuth();
  const userId = session!.userId;

  const { data: event, loading, error, fetch } = useEventDetail(id);
  const { checkFavorite, toggle: toggleFavorite, fetch: fetchFavs } = useFavorites(userId);
  const {
    checkRegistered,
    registerForEvent,
    cancel,
    fetch: fetchRegs,
  } = useRegistrations(userId);

  useEffect(() => {
    fetch();
    fetchFavs();
    fetchRegs();
  }, [fetch, fetchFavs, fetchRegs]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (error || !event) {
    return <ErrorState message={error ?? 'Événement introuvable.'} onRetry={fetch} />;
  }

  const past = isPast(event.startDateTime);
  const full = event.capacity != null && event.registeredCount >= event.capacity;
  const registered = checkRegistered(event.id);
  const favorite = checkFavorite(event.id);

  async function handleRegister() {
    const err = await registerForEvent(id);
    if (err) alert(err);
    else await fetch(); // refresh registeredCount
  }

  async function handleCancel() {
    await cancel(id);
    await fetch();
  }

  function registrationButton() {
    if (past) {
      return <Text style={styles.disabledLabel}>Événement terminé</Text>;
    }
    if (registered) {
      return (
        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
          <Text style={styles.cancelBtnText}>Annuler mon inscription</Text>
        </TouchableOpacity>
      );
    }
    if (full) {
      return <Text style={styles.disabledLabel}>Complet</Text>;
    }
    return (
      <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
        <Text style={styles.registerBtnText}>S'inscrire</Text>
      </TouchableOpacity>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: event.title,
          headerRight: () => (
            <TouchableOpacity onPress={() => toggleFavorite(event.id)} style={{ marginRight: 8 }}>
              <Text style={{ fontSize: 22 }}>{favorite ? '★' : '☆'}</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <View style={styles.badgeRow}>
            <View style={styles.catBadge}>
              <Text style={styles.catBadgeText}>{event.category}</Text>
            </View>
            {past && (
              <View style={styles.pastBadge}>
                <Text style={styles.pastBadgeText}>Passé</Text>
              </View>
            )}
            {full && !past && (
              <View style={styles.fullBadge}>
                <Text style={styles.fullBadgeText}>Complet</Text>
              </View>
            )}
            {registered && (
              <View style={styles.registeredBadge}>
                <Text style={styles.registeredBadgeText}>Inscrit</Text>
              </View>
            )}
          </View>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.subtitle}>{event.locationName} · {formatDateTime(event.startDateTime)}</Text>
        </View>

        <View style={styles.section}>
          <DetailRow label="Date de début" value={formatDateTime(event.startDateTime)} />
          {event.endDateTime && (
            <DetailRow label="Date de fin" value={formatDateTime(event.endDateTime)} />
          )}
          <DetailRow label="Lieu" value={event.locationName} />
          {event.locationAddress && (
            <DetailRow label="Adresse" value={event.locationAddress} />
          )}
          <DetailRow label="Organisateur" value={event.organizerName} />
          {event.capacity != null && (
            <DetailRow
              label="Capacité"
              value={`${event.registeredCount} / ${event.capacity} inscrits`}
            />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{event.description}</Text>
        </View>

        {event.tags && event.tags.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tags</Text>
            <View style={styles.tagRow}>
              {event.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Inscription</Text>
          {registrationButton()}
        </View>
      </ScrollView>
    </>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { padding: 16, paddingBottom: 40, backgroundColor: COLORS.background },
  hero: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  badgeRow: { flexDirection: 'row', gap: 8, marginBottom: 10, flexWrap: 'wrap' },
  catBadge: { backgroundColor: COLORS.accentSoft, borderRadius: RADII.pill, paddingHorizontal: 8, paddingVertical: 4 },
  catBadgeText: { color: COLORS.accentInk, fontSize: 12, fontWeight: '700' },
  pastBadge: { backgroundColor: COLORS.surfaceMuted, borderRadius: RADII.pill, paddingHorizontal: 8, paddingVertical: 4 },
  pastBadgeText: { color: COLORS.muted, fontSize: 12, fontWeight: '700' },
  fullBadge: { backgroundColor: COLORS.dangerSoft, borderRadius: RADII.pill, paddingHorizontal: 8, paddingVertical: 4 },
  fullBadgeText: { color: COLORS.danger, fontSize: 12, fontWeight: '700' },
  registeredBadge: { backgroundColor: COLORS.successSoft, borderRadius: RADII.pill, paddingHorizontal: 8, paddingVertical: 4 },
  registeredBadgeText: { color: COLORS.success, fontSize: 12, fontWeight: '700' },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.ink, marginBottom: 8, lineHeight: 30 },
  subtitle: { fontSize: 13, color: COLORS.muted, lineHeight: 20 },
  section: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  detailRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: COLORS.surfaceMuted,
  },
  detailLabel: { fontSize: 13, color: COLORS.muted, flex: 1 },
  detailValue: { fontSize: 13, color: COLORS.ink, flex: 2, textAlign: 'right', fontWeight: '600' },
  description: { fontSize: 14, color: COLORS.text, lineHeight: 22 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 16 },
  tag: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: { fontSize: 12, color: COLORS.muted, fontWeight: '600' },
  registerBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADII.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  registerBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  cancelBtn: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: '#F3B1B1',
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelBtnText: { color: COLORS.danger, fontSize: 16, fontWeight: '700' },
  disabledLabel: { textAlign: 'center', color: COLORS.muted, fontSize: 14, paddingVertical: 14 },
});
