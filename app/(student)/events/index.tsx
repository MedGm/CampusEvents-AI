import { useEffect } from 'react';
import { View, FlatList, ScrollView, ActivityIndicator, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { router, Stack } from 'expo-router';
import { useEvents } from '@/hooks/useEvents';
import { useEventFilters } from '@/hooks/useEventFilters';
import { useAuth } from '@/hooks/useAuth';
import CatalogFilters from '@/components/events/CatalogFilters';
import EventCard from '@/components/events/EventCard';
import EmptyState from '@/components/ui/EmptyState';
import ErrorState from '@/components/ui/ErrorState';
import AppLogo from '@/components/ui/AppLogo';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

export default function StudentEventsScreen() {
  const { logout } = useAuth();
  const { data: events, loading, error, fetch } = useEvents();
  const {
    search, setSearch,
    category, setCategory,
    period, setPeriod,
    filtered,
  } = useEventFilters(events);

  useEffect(() => {
    fetch();
  }, []);

  return (
    <>
      <Stack.Screen options={{ title: 'Événements', headerShown: true }} />
      <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <AppLogo size={48} />
            <View style={styles.heroTextBlock}>
              <Text style={styles.heroTitle}>Événements</Text>
              <Text style={styles.heroSubtitle}>Découvrez, filtrez et gardez en vue ce qui compte sur le campus.</Text>
            </View>
          </View>
          <View style={styles.heroActions}>
            <TouchableOpacity onPress={() => router.push('/(student)/assistant')} style={styles.aiBtn}>
              <Text style={styles.aiBtnText}>Assistant IA</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/(student)/favorites')} style={styles.ghostBtn}>
              <Text style={styles.ghostBtnText}>Favoris</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/(student)/registrations')} style={styles.ghostBtn}>
              <Text style={styles.ghostBtnText}>Inscriptions</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={logout} style={styles.ghostBtn}>
              <Text style={styles.ghostBtnText}>Déco.</Text>
            </TouchableOpacity>
          </View>
        </View>

        <CatalogFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          period={period}
          onPeriodChange={setPeriod}
        />

        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={COLORS.accent} />
          </View>
        )}

        {!loading && error && (
          <ErrorState message={`Erreur : ${error}`} onRetry={fetch} />
        )}

        {!loading && !error && filtered.length === 0 && (
          <EmptyState message="Aucun événement trouvé." />
        )}

        {!loading && !error && filtered.length > 0 && (
          <View style={styles.list}>
            {filtered.map((item) => (
              <EventCard
                key={item.id}
                event={item}
                onPress={() => router.push(`/(student)/events/${item.id}`)}
              />
            ))}
          </View>
        )}
      </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingBottom: 20 },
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
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroTextBlock: { flex: 1 },
  heroTitle: { fontSize: 22, fontWeight: '800', color: COLORS.ink },
  heroSubtitle: { fontSize: 13, lineHeight: 19, color: COLORS.muted, marginTop: 4 },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  aiBtn: {
    backgroundColor: COLORS.ink,
    borderRadius: RADII.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  aiBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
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
});
