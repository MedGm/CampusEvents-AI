import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { CATEGORIES } from '@/constants/categories';
import { EventCategory } from '@/types/event';
import { PeriodFilter } from '@/hooks/useEventFilters';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  category: EventCategory | 'all';
  onCategoryChange: (v: EventCategory | 'all') => void;
  period: PeriodFilter;
  onPeriodChange: (v: PeriodFilter) => void;
}

const PERIOD_OPTIONS: { label: string; value: PeriodFilter }[] = [
  { label: 'Tous', value: 'all' },
  { label: 'À venir', value: 'upcoming' },
  { label: 'Passés', value: 'past' },
];

export default function CatalogFilters({
  search, onSearchChange,
  category, onCategoryChange,
  period, onPeriodChange,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Explorer le catalogue</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Rechercher un événement..."
        placeholderTextColor={COLORS.muted}
        value={search}
        onChangeText={onSearchChange}
        autoCapitalize="none"
        returnKeyType="search"
      />

      {/* Period filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {PERIOD_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.chip, period === opt.value && styles.chipActive]}
            onPress={() => onPeriodChange(opt.value)}
          >
            <Text style={[styles.chipText, period === opt.value && styles.chipTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}

        <View style={styles.divider} />

        {/* Category filter */}
        <TouchableOpacity
          style={[styles.chip, category === 'all' && styles.chipActive]}
          onPress={() => onCategoryChange('all')}
        >
          <Text style={[styles.chipText, category === 'all' && styles.chipTextActive]}>
            Toutes
          </Text>
        </TouchableOpacity>

        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, category === cat && styles.chipActive]}
            onPress={() => onCategoryChange(cat)}
          >
            <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingBottom: 12,
  },
  label: { marginHorizontal: 12, marginTop: 8, marginBottom: 8, color: COLORS.muted, fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  searchInput: {
    marginHorizontal: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    backgroundColor: COLORS.surface,
    color: COLORS.ink,
    ...SHADOW,
  },
  chipRow: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    gap: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  chipActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentSoft },
  chipText: { fontSize: 12, color: COLORS.muted },
  chipTextActive: { color: COLORS.accentInk, fontWeight: '700' },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: COLORS.border,
    marginHorizontal: 4,
  },
});
