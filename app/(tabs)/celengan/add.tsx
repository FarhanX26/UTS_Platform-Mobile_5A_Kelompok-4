// app/(tabs)/celengan/add.tsx

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  Alert 
} from 'react-native';
import { useRouter } from 'expo-router';
import { useCelengan } from '../../../src/context/CelenganContext'; // <-- Import hook

export default function AddCelenganScreen() {
  const router = useRouter();
  const { addCelengan } = useCelengan(); // <-- Ambil fungsi dari context

  const [nama, setNama] = useState('');
  const [target, setTarget] = useState('');

  const handleSimpan = () => {
    const targetAngka = parseInt(target, 10);

    // Validasi
    if (!nama.trim() || !target.trim()) {
      Alert.alert('Error', 'Nama dan Target tidak boleh kosong!');
      return;
    }
    if (isNaN(targetAngka) || targetAngka <= 0) {
      Alert.alert('Error', 'Target harus berupa angka lebih dari 0');
      return;
    }

    // Panggil fungsi dari context untuk menyimpan
    addCelengan(nama, targetAngka);

    // Tutup modal setelah berhasil
    router.back();
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.form}>
        <Text style={styles.label}>Nama Celengan</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: Beli Sepatu"
          value={nama}
          onChangeText={setNama}
        />
        
        <Text style={styles.label}>Target (Rp)</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: 1000000"
          value={target}
          onChangeText={setTarget}
          keyboardType="number-pad" // Keyboard angka
        />
        
        <TouchableOpacity style={styles.button} onPress={handleSimpan}>
          <Text style={styles.buttonText}>Simpan</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.buttonBatal]} onPress={() => router.back()}>
          <Text style={styles.buttonBatalText}>Batal</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonBatal: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  buttonBatalText: {
    color: '#555',
    fontSize: 16,
    fontWeight: 'bold',
  }
});