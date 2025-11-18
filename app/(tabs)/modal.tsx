// app/modal.tsx (atau app/(tabs)/modal.tsx)

import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TextInput, TouchableOpacity, 
  FlatList, Alert, KeyboardAvoidingView, Platform 
} from 'react-native';
import { useRouter } from 'expo-router';
// VVV PERBAIKAN DI SINI: Gunakan useCelengan, JANGAN useTarget VVV
import { useCelengan } from '../../src/context/CelenganContext'; 
import { FontAwesome } from '@expo/vector-icons';

export default function ModalScreen() {
  const router = useRouter();
  
  // VVV PERBAIKAN DI SINI: Gunakan hook dari CelenganContext VVV
  const { celenganList, updateBalance } = useCelengan(); 
  
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [nominal, setNominal] = useState('');

  // Fungsi Format Rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
  };

  // Handle Transaksi
  const handleTransaction = (type: 'nabung' | 'tarik') => {
    if (!selectedId) {
      Alert.alert('Pilih Celengan', 'Silakan pilih celengan terlebih dahulu.');
      return;
    }
    
    const amount = parseInt(nominal, 10);
    if (!amount || amount <= 0) {
      Alert.alert('Nominal Salah', 'Masukkan nominal yang valid.');
      return;
    }

    // Jika tarik, nominal jadi negatif
    const finalAmount = type === 'nabung' ? amount : -amount;
    
    // Panggil fungsi updateBalance dari context
    updateBalance(selectedId, finalAmount);
    
    Alert.alert('Sukses', `Berhasil ${type === 'nabung' ? 'menabung' : 'menarik'} dana!`);
    router.back(); // Tutup modal
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.header}>Pilih Celengan</Text>
        
        {/* List Pilihan Celengan */}
        <View style={styles.listContainer}>
          <FlatList
            data={celenganList}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={[
                  styles.item, 
                  selectedId === item.id && styles.itemSelected
                ]}
                onPress={() => setSelectedId(item.id)}
              >
                <View>
                  <Text style={[styles.itemName, selectedId === item.id && styles.textSelected]}>
                    {item.nama}
                  </Text>
                  <Text style={[styles.itemBalance, selectedId === item.id && styles.textSelected]}>
                    {formatRupiah(item.terkumpul)}
                  </Text>
                </View>
                {selectedId === item.id && (
                  <FontAwesome name="check-circle" size={24} color="#fff" />
                )}
              </TouchableOpacity>
            )}
            ListEmptyComponent={<Text style={styles.empty}>Belum ada celengan.</Text>}
          />
        </View>

        <Text style={styles.label}>Nominal (Rp)</Text>
        <TextInput
          style={styles.input}
          placeholder="0"
          keyboardType="number-pad"
          value={nominal}
          onChangeText={setNominal}
        />

        <View style={styles.actionButtons}>
          {/* Tombol Nabung */}
          <TouchableOpacity 
            style={[styles.btn, styles.btnDeposit]} 
            onPress={() => handleTransaction('nabung')}
          >
            <FontAwesome name="arrow-up" size={16} color="#fff" style={{marginRight:8}} />
            <Text style={styles.btnText}>Nabung (+)</Text>
          </TouchableOpacity>

          {/* Tombol Tarik */}
          <TouchableOpacity 
            style={[styles.btn, styles.btnWithdraw]} 
            onPress={() => handleTransaction('tarik')}
          >
            <FontAwesome name="arrow-down" size={16} color="#fff" style={{marginRight:8}} />
            <Text style={styles.btnText}>Tarik (-)</Text>
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, padding: 24 },
  header: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  listContainer: {
    maxHeight: 250, 
    marginBottom: 24,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f9f9f9',
  },
  itemSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  itemName: { fontSize: 16, fontWeight: '600' },
  itemBalance: { fontSize: 14, color: '#666', marginTop: 4 },
  textSelected: { color: '#fff' },
  empty: { textAlign: 'center', color: '#888', marginVertical: 20 },
  
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  input: {
    height: 60,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'right', 
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  btnDeposit: { backgroundColor: '#34C759' }, 
  btnWithdraw: { backgroundColor: '#FF3B30' }, 
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});