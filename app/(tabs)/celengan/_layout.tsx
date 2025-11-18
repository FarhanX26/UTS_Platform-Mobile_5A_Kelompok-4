// app/(tabs)/celengan/_layout.tsx
import { Stack } from 'expo-router';

export default function CelenganLayout() {
  return (
    // Tidak perlu CelenganProvider lagi di sini
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Celengan Saya' }} />
      <Stack.Screen name="add" options={{ title: 'Tambah', presentation: 'modal' }} />
      <Stack.Screen name="[id]" options={{ title: 'Detail' }} />
    </Stack>
  );
}