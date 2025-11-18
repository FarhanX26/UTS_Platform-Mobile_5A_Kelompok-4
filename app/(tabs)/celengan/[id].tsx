// app/(tabs)/celengan/[id].tsx

import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useCelengan } from '../../../src/context/CelenganContext'; // <-- Import hook
import { useEffect, useState } from 'react';
import { Celengan } from '../../../src/types/celengan';

// Fungsi untuk format Rupiah
const formatRupiah = (angka: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);
};

export default function CelenganDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getCelenganById } = useCelengan(); // <-- Ambil fungsi dari context
  const [item, setItem] = useState<Celengan | null>(null);

  useEffect(() => {
    if (id) {
      const foundItem = getCelenganById(id);
      if (foundItem) {
        setItem(foundItem);
      }
    }
  }, [id, getCelenganById]);

  // Tampilkan loading jika data belum ditemukan
  if (!item) {
    return (
      <View style={styles.container}>
        <Text>Mencari celengan...</Text>
      </View>
    );
  }

  // Tampilkan jika celengan tidak ada
  if (!item) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Celengan tidak ditemukan</Text>
        <Text>ID: {id}</Text>
      </View>
    );
  }

  // Tampilkan detail
  const sisa = item.target - item.terkumpul;
  const progress = (item.terkumpul / item.target) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.nama}</Text>
      <Text style={styles.idText}>ID: {item.id}</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Target</Text>
        <Text style={styles.value}>{formatRupiah(item.target)}</Text>
        
        <Text style={styles.label}>Terkumpul</Text>
        <Text style={styles.valueTerkumpul}>{formatRupiah(item.terkumpul)}</Text>

        <Text style={styles.label}>Sisa</Text>
        <Text style={styles.valueSisa}>
          {sisa > 0 ? formatRupiah(sisa) : 'LUNAS!'}
        </Text>
        
        <Text style={styles.label}>Progress</Text>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${progress > 100 ? 100 : progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{progress.toFixed(1)}%</Text>
      </View>
      
      {/* Nanti di sini Anda bisa tambahkan tombol "Tambah/Kurang Tabungan" */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  idText: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 24,
    fontStyle: 'italic',
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  label: {
    fontSize: 16,
    color: '#555',
    marginTop: 12,
  },
  value: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  valueTerkumpul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  valueSisa: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF3B30',
  },
  progressBarBackground: {
    height: 20,
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#007AFF',
  },
  progressText: {
    textAlign: 'center',
    marginTop: 4,
    fontWeight: 'bold',
    color: '#007AFF',
  }
});