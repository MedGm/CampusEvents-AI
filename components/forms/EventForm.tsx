import {
  View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { eventSchema, EventFormValues } from '@/utils/validation';
import { CATEGORIES } from '@/constants/categories';
import { CampusEvent } from '@/types/event';
import { toInputDateTime } from '@/utils/date';
import { tagsToInput as tagsToStr } from '@/utils/tags';
import { COLORS, RADII, SHADOW } from '@/constants/theme';

interface Props {
  initial?: CampusEvent;
  onSubmit: (values: EventFormValues) => Promise<void>;
  submitLabel: string;
  loading: boolean;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <Text style={styles.fieldError}>{message}</Text>;
}

export default function EventForm({ initial, onSubmit, submitLabel, loading }: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: initial?.title ?? '',
      description: initial?.description ?? '',
      category: initial?.category ?? 'Other',
      startDateTime: initial ? toInputDateTime(initial.startDateTime) : '',
      endDateTime: initial?.endDateTime ? toInputDateTime(initial.endDateTime) : '',
      locationName: initial?.locationName ?? '',
      locationAddress: initial?.locationAddress ?? '',
      organizerName: initial?.organizerName ?? '',
      capacity: initial?.capacity != null ? String(initial.capacity) : '',
      imageUrl: initial?.imageUrl ?? '',
      tags: tagsToStr(initial?.tags),
    },
  });

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>{initial ? 'Modifier l’événement' : 'Créer un événement'}</Text>
        <Text style={styles.heroText}>
          Gardez un formulaire simple, lisible et adapté au mobile pour saisir les informations essentielles.
        </Text>
      </View>

      <Field label="Titre *" error={errors.title?.message}>
        <Controller
          control={control}
          name="title"
          render={({ field }) => (
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="Titre de l'événement"
            />
          )}
        />
      </Field>

      <Field label="Description *" error={errors.description?.message}>
        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <TextInput
              style={[styles.input, styles.multiline, errors.description && styles.inputError]}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="Description de l'événement"
              multiline
              numberOfLines={4}
            />
          )}
        />
      </Field>

      <Field label="Catégorie *" error={errors.category?.message}>
        <Controller
          control={control}
          name="category"
          render={({ field }) => (
            <View style={styles.categoryRow}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.catChip, field.value === cat && styles.catChipActive]}
                  onPress={() => field.onChange(cat)}
                >
                  <Text style={[styles.catChipText, field.value === cat && styles.catChipTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        />
      </Field>

      <Field label="Date de début * (AAAA-MM-JJTHH:mm)" error={errors.startDateTime?.message}>
        <Controller
          control={control}
          name="startDateTime"
          render={({ field }) => (
            <TextInput
              style={[styles.input, errors.startDateTime && styles.inputError]}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="2026-05-20T14:00"
              autoCapitalize="none"
            />
          )}
        />
      </Field>

      <Field label="Date de fin (AAAA-MM-JJTHH:mm)" error={errors.endDateTime?.message}>
        <Controller
          control={control}
          name="endDateTime"
          render={({ field }) => (
            <TextInput
              style={[styles.input, errors.endDateTime && styles.inputError]}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="2026-05-20T16:00 (optionnel)"
              autoCapitalize="none"
            />
          )}
        />
      </Field>

      <Field label="Lieu *" error={errors.locationName?.message}>
        <Controller
          control={control}
          name="locationName"
          render={({ field }) => (
            <TextInput
              style={[styles.input, errors.locationName && styles.inputError]}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="Amphi A"
            />
          )}
        />
      </Field>

      <Field label="Adresse du lieu" error={errors.locationAddress?.message}>
        <Controller
          control={control}
          name="locationAddress"
          render={({ field }) => (
            <TextInput
              style={styles.input}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="Bâtiment B, campus central (optionnel)"
            />
          )}
        />
      </Field>

      <Field label="Organisateur *" error={errors.organizerName?.message}>
        <Controller
          control={control}
          name="organizerName"
          render={({ field }) => (
            <TextInput
              style={[styles.input, errors.organizerName && styles.inputError]}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="Club Info / Prof. Martin"
            />
          )}
        />
      </Field>

      <Field label="Capacité max" error={errors.capacity?.message}>
        <Controller
          control={control}
          name="capacity"
          render={({ field }) => (
            <TextInput
              style={[styles.input, errors.capacity && styles.inputError]}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="50 (optionnel)"
              keyboardType="number-pad"
            />
          )}
        />
      </Field>

      <Field label="Tags (séparés par virgule)" error={errors.tags?.message}>
        <Controller
          control={control}
          name="tags"
          render={({ field }) => (
            <TextInput
              style={styles.input}
              value={field.value}
              onChangeText={field.onChange}
              placeholder="IA, data science, atelier (optionnel)"
              autoCapitalize="none"
            />
          )}
        />
      </Field>

      <TouchableOpacity
        style={[styles.submitBtn, loading && styles.disabled]}
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
      >
        <Text style={styles.submitText}>{loading ? 'Enregistrement...' : submitLabel}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Field({
  label, error, children,
}: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      <FieldError message={error} />
    </View>
  );
}

const styles = StyleSheet.create({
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
  heroTitle: { fontSize: 20, fontWeight: '800', color: COLORS.ink, marginBottom: 6 },
  heroText: { fontSize: 13, lineHeight: 20, color: COLORS.muted },
  field: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '700', color: COLORS.text, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    fontSize: 15,
    backgroundColor: COLORS.surface,
    color: COLORS.ink,
  },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  inputError: { borderColor: COLORS.danger },
  fieldError: { color: COLORS.danger, fontSize: 12, marginTop: 4 },
  categoryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceMuted,
  },
  catChipActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentSoft },
  catChipText: { fontSize: 13, color: COLORS.text },
  catChipTextActive: { color: COLORS.accentInk, fontWeight: '700' },
  submitBtn: {
    marginTop: 8,
    backgroundColor: COLORS.accent,
    borderRadius: RADII.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  disabled: { opacity: 0.6 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
