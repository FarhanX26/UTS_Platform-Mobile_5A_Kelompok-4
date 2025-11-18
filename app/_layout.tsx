// app/_layout.tsx

import { AuthProvider, useAuth } from '../src/context/AuthContext';
import { CelenganProvider } from '../src/context/CelenganContext';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

// 1. Komponen Navigasi & Logika Redirect
function RootLayoutNav() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    // Jangan lakukan apa-apa jika masih loading awal
    if (isLoading) return;

    // Cek apakah user sedang berada di dalam grup (tabs) / halaman utama
    const inTabsGroup = segments[0] === '(tabs)';

    // LOGIKA UTAMA:
    if (!user && inTabsGroup) {
      // 1. Jika User KOSONG (sudah logout) TAPI masih di dalam aplikasi (tabs)
      // -> LEMPAR KE HALAMAN WELCOME
      router.replace('/welcome');
      
    } else if (user && (segments[0] === 'login' || segments[0] === 'register' || segments[0] === 'welcome')) {
      // 2. Jika User ADA (sudah login) TAPI ada di halaman login/welcome
      // -> LEMPAR MASUK KE DASHBOARD
      router.replace('/(tabs)');
    }
  }, [user, isLoading, segments]); // <-- Efek ini jalan otomatis saat 'user' berubah

  // Tampilkan loading spinner saat aplikasi baru dibuka
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen 
        name="modal" 
        options={{ 
          presentation: 'modal',
          headerShown: true,
          title: 'Transaksi Cepat'
        }} 
      />
    </Stack>
  );
}

// 2. Komponen Utama (Export Default)
// Membungkus aplikasi dengan Provider
export default function RootLayout() {
  return (
    <AuthProvider>
      <CelenganProvider>
        <RootLayoutNav />
      </CelenganProvider>
    </AuthProvider>
  );
}