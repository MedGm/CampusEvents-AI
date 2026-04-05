import { useEffect, useState } from 'react';
import { View, ActivityIndicator, Alert, Text } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import EventForm from '@/components/forms/EventForm';
import { EventFormValues } from '@/utils/validation';
import { getEventById, updateEvent } from '@/database/events';
import { clearAllCache } from '@/database/llmResults';
import { CampusEvent } from '@/types/event';
import { parseTags } from '@/utils/tags';

export default function AdminEditEventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loadingEvent, setLoadingEvent] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function load() {
      const e = await getEventById(id);
      if (!e) { setNotFound(true); } else { setEvent(e); }
      setLoadingEvent(false);
    }
    load();
  }, [id]);

  async function handleSubmit(values: EventFormValues) {
    setSaving(true);
    try {
      await updateEvent(id, {
        title: values.title.trim(),
        description: values.description.trim(),
        category: values.category as any,
        startDateTime: values.startDateTime,
        endDateTime: values.endDateTime || undefined,
        locationName: values.locationName.trim(),
        locationAddress: values.locationAddress?.trim() || undefined,
        organizerName: values.organizerName.trim(),
        capacity: values.capacity ? Number(values.capacity) : undefined,
        imageUrl: values.imageUrl?.trim() || undefined,
        tags: parseTags(values.tags),
      });
      await clearAllCache();
      router.back();
    } catch (e) {
      Alert.alert('Erreur', `Impossible de sauvegarder : ${String(e)}`);
    } finally {
      setSaving(false);
    }
  }

  if (loadingEvent) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (notFound || !event) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Événement introuvable.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Modifier l\'événement' }} />
      <EventForm
        initial={event}
        onSubmit={handleSubmit}
        submitLabel="Enregistrer les modifications"
        loading={saving}
      />
    </>
  );
}
