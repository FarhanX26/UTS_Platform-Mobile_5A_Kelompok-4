// app/(tabs)/celengan/index.tsx

import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useCelengan } from '../../../src/context/CelenganContext'; // <-- Import hook
import { Celengan } from '../../../src/types/celengan';

// Fungsi untuk format Rupiah
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
};

// Komponen untuk 1 item di list
const CelenganItem = ({ item }: { item: Celengan }) => {
  const router = useRouter();
  const progress = (item.terkumpul / item.target) * 100;

  return (
    <TouchableOpacity 
      style={styles.itemContainer} 
      // Navigasi ke halaman detail saat ditekan
      onPress={() => router.push(`/(tabs)/celengan/${item.id}`)}
    >
      <View style={styles.itemText}>
        <Text style={styles.itemTitle}>{item.nama}</Text>
        <Text style={styles.itemSubtitle}>
          {formatRupiah(item.terkumpul)} / {formatRupiah(item.target)}
        </Text>
      </View>
      {/* Progress Bar Sederhana */}
      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${progress > 100 ? 100 : progress}%` }]} />
      </View>
    </TouchableOpacity>
  );
};

export default function CelenganIndexScreen() {
  const { celenganList } = useCelengan(); // <-- Ambil daftar dari context

  return (
    <View style={styles.container}>
      {/* Tombol Tambah Celengan (dipindah ke atas) */}
      <Link href="/(tabs)/celengan/add" asChild>
        <TouchableOpacity style={styles.button}>
          <FontAwesome name="plus" size={16} color="#fff" />
          <Text style={styles.buttonText}> Tambah Celengan</Text>
        </TouchableOpacity>
      </Link>

      {/* Daftar Celengan */}
      <FlatList
        data={celenganList}
        renderItem={({ item }) => <CelenganItem item={item} />}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Belum ada celengan. Ayo buat satu!</Text>
        }
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  list: {
    width: '100%',
  },
  itemContainer: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemText: {
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  progressBarBackground: {
    height: 10,
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 5,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
    fontSize: 16,
    color: '#888',
  },
});