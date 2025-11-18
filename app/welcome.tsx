// app/welcome.tsx

import React from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, Dimensions 
} from 'react-native';
// Perbaikan: Gunakan 'useRouter' (bukan userRouter)
import { useRouter } from 'expo-router'; 
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function WelcomeScreen() {
  // Perbaikan: panggil hook useRouter()
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Bagian Atas: Ilustrasi (Menggunakan View biasa warna Biru) */}
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name="piggy-bank-outline" size={80} color="#fff" />
        </View>
        <Text style={styles.appName}>Celengan AHEUY</Text>
        <Text style={styles.tagline}>Wujudkan impianmu, mulai menabung hari ini.</Text>
      </View>

      {/* Bagian Bawah: Tombol */}
      <View style={styles.footer}>
        {/* Tombol Masuk */}
        <TouchableOpacity 
          style={[styles.button, styles.btnLogin]}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.textLogin}>Masuk</Text>
        </TouchableOpacity>

        {/* Tombol Daftar */}
        <TouchableOpacity 
          style={[styles.button, styles.btnRegister]}
          onPress={() => router.push('/register')}
        >
          <Text style={styles.textRegister}>Buat Akun Baru</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flex: 2,
    backgroundColor: '#007AFF', // Warna Biru Solid (Pengganti Gradient)
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 20,
    // Tambahkan bayangan agar terlihat elegan
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)', // Lingkaran transparan
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: '#E3F2FD',
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 16, // Jarak antar tombol
  },
  button: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnLogin: {
    backgroundColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  textLogin: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  btnRegister: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  textRegister: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});