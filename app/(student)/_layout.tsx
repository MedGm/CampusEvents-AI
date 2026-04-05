import { Stack, Redirect } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';

export default function StudentLayout() {
  const { session } = useAuth();

  if (!session || session.role !== 'student') {
    return <Redirect href="/login" />;
  }

  return <Stack screenOptions={{ headerShown: true }} />;
}
