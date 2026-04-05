import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CampusEvent } from '@/types/event';
import { formatDateTime } from '@/utils/date';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

interface Props {
  event: CampusEvent;
  onPress: () => void;
  rightAction?: React.ReactNode;
}

export default function EventCard({ event, onPress, rightAction }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.topRow}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{event.category}</Text>
        </View>
        {rightAction && <View style={styles.actions}>{rightAction}</View>}
      </View>

      <Text style={styles.title} numberOfLines={2}>{event.title}</Text>

      <View style={styles.metaRow}>
        <Text style={styles.meta}>{formatDateTime(event.startDateTime)}</Text>
        <Text style={styles.dot}>•</Text>
        <Text style={styles.meta} numberOfLines={1}>{event.locationName}</Text>
      </View>

      <Text style={styles.organizer} numberOfLines={1}>{event.organizerName}</Text>

      {event.capacity != null && (
        <View style={styles.capacityPill}>
          <Text style={styles.capacityText}>
            {event.registeredCount} / {event.capacity} inscrits
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 },
  actions: { marginLeft: 10 },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentSoft,
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  categoryText: { fontSize: 11, color: COLORS.accentInk, fontWeight: '700' },
  title: { fontSize: 16, fontWeight: '800', color: COLORS.ink, lineHeight: 22 },
  metaRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', marginTop: 8 },
  meta: { fontSize: 12, color: COLORS.muted },
  dot: { fontSize: 12, color: COLORS.muted, marginHorizontal: 6 },
  organizer: { fontSize: 13, color: COLORS.text, marginTop: 4, fontWeight: '600' },
  capacityPill: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.pill,
  },
  capacityText: { fontSize: 11, color: COLORS.muted, fontWeight: '700' },
});
