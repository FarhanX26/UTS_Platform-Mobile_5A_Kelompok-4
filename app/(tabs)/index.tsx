// app/(tabs)/index.tsx

import React from 'react';
import { 
  View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity 
} from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { useCelengan } from '../../src/context/CelenganContext';
import { PieChart } from 'react-native-chart-kit'; // Library grafik
import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// Ambil lebar layar untuk grafik responsif
const screenWidth = Dimensions.get('window').width;

export default function HomeScreen() {
  const { user } = useAuth();
  const { celenganList } = useCelengan();
  const router = useRouter();

  // 1. HITUNG DATA STATISTIK
  const totalTarget = celenganList.reduce((acc, item) => acc + item.target, 0);
  const totalTerkumpul = celenganList.reduce((acc, item) => acc + item.terkumpul, 0);
  const sisaTarget = totalTarget - totalTerkumpul > 0 ? totalTarget - totalTerkumpul : 0;

  // Hitung Persentase Global
  const persentaseGlobal = totalTarget > 0 
    ? ((totalTerkumpul / totalTarget) * 100).toFixed(1) 
    : '0';

  // Format Rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
    }).format(angka);
  };

  // 2. DATA UNTUK GRAFIK (PIE CHART)
  const chartData = [
    {
      name: 'Terkumpul',
      population: totalTerkumpul,
      color: '#4CAF50', // Hijau
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
    {
      name: 'Sisa',
      population: sisaTarget,
      color: '#e0e0e0', // Abu-abu
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    },
  ];

  // 3. SETUP CHART CONFIG
  const chartConfig = {
    backgroundGradientFrom: '#1E2923',
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: '#08130D',
    backgroundGradientToOpacity: 0.5,
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* HEADER: Sapaan */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Halo, {user?.name || 'Teman'}!</Text>
          <Text style={styles.subGreeting}>Semangat menabung hari ini.</Text>
        </View>
        {/* Avatar Placeholder */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </Text>
        </View>
      </View>

      {/* FITUR 1: KARTU RINGKASAN */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <View>
            <Text style={styles.summaryLabel}>Total Tabungan</Text>
            <Text style={styles.summaryValue}>{formatRupiah(totalTerkumpul)}</Text>
          </View>
          <View style={styles.percentageBadge}>
            <Text style={styles.percentageText}>{persentaseGlobal}%</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.targetLabel}>Dari Total Target:</Text>
          <Text style={styles.targetValue}>{formatRupiah(totalTarget)}</Text>
        </View>
      </View>

      {/* FITUR 2: GRAFIK VISUAL */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Analisis Keuangan</Text>
        <View style={styles.chartContainer}>
          <PieChart
            data={chartData}
            width={screenWidth - 48}
            height={220}
            chartConfig={chartConfig}
            accessor={'population'}
            backgroundColor={'transparent'}
            paddingLeft={'15'}
            center={[10, 0]}
            absolute // Menampilkan angka absolut di grafik
          />
        </View>
      </View>

      {/* FITUR 3: CELENGAN AKTIF (Preview) */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Celengan Anda</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/celengan')}>
            <Text style={styles.seeAll}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        {celenganList.slice(0, 3).map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.miniCard}
            onPress={() => router.push(`/(tabs)/celengan/${item.id}`)}
          >
            <View style={styles.miniIcon}>
              <FontAwesome name="bank" size={20} color="#007AFF" />
            </View>
            <View style={styles.miniContent}>
              <Text style={styles.miniTitle}>{item.nama}</Text>
              <Text style={styles.miniSubtitle}>
                {formatRupiah(item.terkumpul)} / {formatRupiah(item.target)}
              </Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#ccc" />
          </TouchableOpacity>
        ))}
        
        {celenganList.length === 0 && (
          <Text style={styles.emptyText}>Belum ada data celengan.</Text>
        )}
      </View>

      <View style={{ height: 40 }} /> 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA', // Latar belakang sedikit abu-abu muda agar elegan
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  subGreeting: { fontSize: 14, color: '#888', marginTop: 4 },
  avatar: {
    width: 50, height: 50, borderRadius: 25, backgroundColor: '#E1F5FE',
    justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: 'bold', color: '#007AFF' },
  
  // Summary Card Styles
  summaryCard: {
    margin: 24,
    padding: 20,
    backgroundColor: '#007AFF', // Kartu biru
    borderRadius: 16,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 4 },
  summaryValue: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  percentageBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  percentageText: { color: '#fff', fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: 12 },
  targetLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  targetValue: { color: '#fff', fontSize: 16, fontWeight: '600' },

  // Section Styles
  section: { paddingHorizontal: 24, marginTop: 8, marginBottom: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  seeAll: { color: '#007AFF', fontWeight: '600' },
  
  // Chart Styles
  chartContainer: {
    backgroundColor: '#fff', borderRadius: 16, padding: 8, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 3,
  },

  // Mini List Styles
  miniCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    padding: 16, borderRadius: 12, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 4, elevation: 2,
  },
  miniIcon: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: '#F0F8FF',
    justifyContent: 'center', alignItems: 'center', marginRight: 16,
  },
  miniContent: { flex: 1 },
  miniTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  miniSubtitle: { fontSize: 13, color: '#888', marginTop: 2 },
  emptyText: { textAlign: 'center', color: '#aaa', fontStyle: 'italic' },
});