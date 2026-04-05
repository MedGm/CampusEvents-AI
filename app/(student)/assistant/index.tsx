import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router, Stack } from 'expo-router';
import AppLogo from '@/components/ui/AppLogo';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

const FEATURES = [
  {
    href: '/(student)/assistant/search' as const,
    title: 'Recherche intelligente',
    description: 'Décrivez ce que vous cherchez en langage naturel.',
    color: '#7C3AED',
    icon: '🔎',
  },
  {
    href: '/(student)/assistant/recommendations' as const,
    title: 'Recommandations',
    description: 'Événements suggérés selon vos favoris et inscriptions.',
    color: '#2563EB',
    icon: '⚡',
  },
  {
    href: '/(student)/assistant/planning' as const,
    title: 'Planification',
    description: 'Obtenez un planning adapté à vos contraintes.',
    color: '#059669',
    icon: '📋',
  },
  {
    href: '/(student)/assistant/qa' as const,
    title: 'Questions / Réponses',
    description: 'Posez une question sur le catalogue d\'événements.',
    color: '#D97706',
    icon: '💡',
  },
];

export default function AssistantScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Assistant IA' }} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <AppLogo size={56} />
          <Text style={styles.title}>Assistant IA</Text>
          <Text style={styles.intro}>
            Votre assistant intelligent pour explorer les événements du campus.
          </Text>
        </View>

        {FEATURES.map((f) => (
          <TouchableOpacity
            key={f.href}
            style={styles.card}
            onPress={() => router.push(f.href)}
            activeOpacity={0.8}
          >
            <View style={[styles.iconBox, { backgroundColor: f.color + '15', borderColor: f.color + '40' }]}>
              <Text style={[styles.iconMark, { color: f.color }]}>●</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={[styles.cardTitle, { color: f.color }]}>{f.title}</Text>
              <Text style={styles.cardDesc}>{f.description}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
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
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.ink, marginTop: 10 },
  intro: { fontSize: 14, color: COLORS.muted, marginTop: 6, lineHeight: 20, textAlign: 'center' },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconMark: { fontSize: 28, fontWeight: '900' },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '800', marginBottom: 2 },
  cardDesc: { fontSize: 13, color: COLORS.muted, lineHeight: 18 },
  arrow: { fontSize: 22, color: COLORS.border },
});
