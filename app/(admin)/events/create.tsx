import { useState } from 'react';
import { Alert } from 'react-native';
import { router, Stack } from 'expo-router';
import { generateId } from '@/utils/id';
import EventForm from '@/components/forms/EventForm';
import { EventFormValues } from '@/utils/validation';
import { createEvent } from '@/database/events';
import { clearAllCache } from '@/database/llmResults';
import { parseTags } from '@/utils/tags';

export default function AdminCreateEventScreen() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(values: EventFormValues) {
    setLoading(true);
    try {
      await createEvent(generateId(), {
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
      Alert.alert('Erreur', `Impossible de créer l'événement : ${String(e)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Créer un événement' }} />
      <EventForm
        onSubmit={handleSubmit}
        submitLabel="Créer l'événement"
        loading={loading}
      />
    </>
  );
}
