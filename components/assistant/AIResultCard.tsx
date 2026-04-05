import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CampusEvent } from '@/types/event';
import { formatDateTime } from '@/utils/date';
import { router } from 'expo-router';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

interface Props {
  event: CampusEvent;
  reason: string;
  slot?: string; // for planning
}

export default function AIResultCard({ event, reason, slot }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/(student)/events/${event.id}`)}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.catBadge}>
          <Text style={styles.catText}>{event.category}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>{event.title}</Text>
      </View>
      <Text style={styles.meta}>
        {slot ? `Créneau suggéré : ${formatDateTime(slot)}` : formatDateTime(event.startDateTime)}
      </Text>
      <Text style={styles.meta}>{event.locationName}</Text>
      <View style={styles.reasonBox}>
        <Text style={styles.reasonLabel}>Pourquoi : </Text>
        <Text style={styles.reasonText}>{reason}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
    ...SHADOW,
  },
  header: { marginBottom: 6 },
  catBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentSoft,
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 4,
  },
  catText: { fontSize: 11, color: COLORS.accentInk, fontWeight: '700' },
  title: { fontSize: 15, fontWeight: '800', color: COLORS.ink },
  meta: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  reasonBox: {
    flexDirection: 'row',
    marginTop: 8,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.md,
    padding: 8,
  },
  reasonLabel: { fontSize: 12, color: COLORS.accentInk, fontWeight: '800' },
  reasonText: { fontSize: 12, color: COLORS.text, flex: 1, lineHeight: 18 },
});
