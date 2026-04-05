import { useEffect, useState } from 'react';
import {
  View, FlatList, TouchableOpacity, Text, StyleSheet,
  Alert, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { useEvents } from '@/hooks/useEvents';
import { deleteEvent } from '@/database/events';
import { clearAllCache } from '@/database/llmResults';
import { useAuth } from '@/hooks/useAuth';
import EventCard from '@/components/events/EventCard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import AppLogo from '@/components/ui/AppLogo';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function AdminEventsScreen() {
  const { session, logout } = useAuth();
  const { data: events, loading, error, fetch } = useEvents();
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => { fetch(); }, [fetch]);

  function confirmDelete(id: string, title: string) {
    Alert.alert(
      'Supprimer l\'événement',
      `Supprimer "${title}" ? Cette action est irréversible.`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => handleDelete(id),
        },
      ]
    );
  }

  async function handleDelete(id: string) {
    setDeleting(id);
    try {
      await deleteEvent(id);
      await clearAllCache();
      await fetch();
    } finally {
      setDeleting(null);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <AppLogo size={48} />
          <View style={styles.heroTextBlock}>
            <Text style={styles.heroTitle}>Gestion des événements</Text>
            <Text style={styles.heroSubtitle}>Créez, modifiez et supprimez des événements dans une interface plus lisible.</Text>
          </View>
        </View>
        <View style={styles.heroActions}>
          <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/(admin)/events/create')}>
            <Text style={styles.addBtnText}>+ Créer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.ghostBtn} onPress={logout}>
            <Text style={styles.ghostBtnText}>Déconnexion</Text>
          </TouchableOpacity>
        </View>
      </View>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      )}

      {!loading && error && (
        <ErrorState message={`Erreur : ${error}`} onRetry={fetch} />
      )}

      {!loading && !error && events?.length === 0 && (
        <EmptyState message="Aucun événement. Créez le premier !" />
      )}

      {!loading && !error && events && events.length > 0 && (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              onPress={() => router.push(`/(admin)/events/edit/${item.id}`)}
              rightAction={
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => router.push(`/(admin)/events/edit/${item.id}`)}
                  >
                    <Text style={styles.editBtnText}>Éditer</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.deleteBtn, deleting === item.id && styles.disabledBtn]}
                    onPress={() => confirmDelete(item.id, item.title)}
                    disabled={deleting === item.id}
                  >
                    <Text style={styles.deleteBtnText}>
                      {deleting === item.id ? '...' : 'Suppr.'}
                    </Text>
                  </TouchableOpacity>
                </View>
              }
            />
          )}
        />
      )}
    </View>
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
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  heroTextBlock: { flex: 1 },
  heroTitle: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  heroSubtitle: { fontSize: 13, lineHeight: 19, color: COLORS.muted, marginTop: 4 },
  heroActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  addBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: RADII.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  addBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  ghostBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  ghostBtnText: { color: COLORS.accentInk, fontSize: 12, fontWeight: '700' },
  list: { padding: 12 },
  cardActions: { flexDirection: 'row', gap: 6 },
  editBtn: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  editBtnText: { color: COLORS.accentInk, fontSize: 12, fontWeight: '700' },
  deleteBtn: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  deleteBtnText: { color: COLORS.danger, fontSize: 12, fontWeight: '700' },
  disabledBtn: { opacity: 0.5 },
});
