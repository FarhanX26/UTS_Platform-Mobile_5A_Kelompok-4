// app/(tabs)/profil.tsx

import React, { useState } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, ScrollView, 
  Switch, Alert, Modal, TextInput, KeyboardAvoidingView, Platform 
} from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';


export default function ProfilScreen() {
  const { user, logout, updateUserData } = useAuth();
  
  // State Switch
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isNotifEnabled, setIsNotifEnabled] = useState(true);

  // State Modal Edit
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState(user?.name || '');

  // Handle Logout
 const handleLogout = () => {
    // Cek jika berjalan di Web (Browser)
    if (Platform.OS === 'web') {
      // Web menggunakan window.confirm standar
      const confirm = window.confirm("Yakin ingin keluar?");
      if (confirm) {
        logout(); // Panggil fungsi logout dari context
      }
    } else {
      // HP (Android/iOS) menggunakan Alert Native
      Alert.alert(
        "Keluar", 
        "Yakin ingin keluar?", 
        [
          { text: "Batal", style: "cancel" },
          { 
            text: "Keluar", 
            style: "destructive", 
            onPress: () => {
              logout(); // Panggil fungsi logout dari context
            } 
          }
        ]
      );
    }
  };

  // Handle Simpan Edit Nama
  const handleSaveName = () => {
    if (newName.trim().length === 0) {
      Alert.alert("Gagal", "Nama tidak boleh kosong");
      return;
    }
    updateUserData(newName); // Update ke context & storage
    setModalVisible(false);  // Tutup modal
    Alert.alert("Sukses", "Profil berhasil diperbarui!");
  };

  // Handle Hapus Akun
  const handleDeleteAccount = () => {
    Alert.alert(
      "Hapus Akun Permanen", 
      "Tindakan ini tidak bisa dibatalkan. Semua data celengan akan hilang.",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "HAPUS SELAMANYA", 
          style: "destructive", 
          onPress: () => {
            // Di sini panggil API delete account jika ada
            logout(); // Logout paksa
            Alert.alert("Akun Dihapus", "Sampai jumpa.");
          } 
        }
      ]
    );
  };

  // Komponen Item Menu
  const MenuItem = ({ icon, title, onPress, color = "#007AFF", rightElement }: any) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} disabled={!!rightElement}>
      <View style={styles.menuLeft}>
        <View style={[styles.iconContainer, { backgroundColor: color + '15' }]}> 
          {/* Opacity 15% pada background icon */}
          <Ionicons name={icon} size={20} color={color} />
        </View>
        <Text style={[styles.menuText, { color: color === '#FF3B30' ? color : '#000' }]}>{title}</Text>
      </View>
      {rightElement ? rightElement : <Ionicons name="chevron-forward" size={20} color="#ccc" />}
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* HEADER: Avatar */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </Text>
            <TouchableOpacity style={styles.editAvatarBadge} onPress={() => {
              setNewName(user?.name || '');
              setModalVisible(true);
            }}>
              <Ionicons name="pencil" size={14} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <View style={styles.statusBadge}><Text style={styles.statusText}>Member Premium</Text></View>
        </View>

        {/* SECTION 1: Pengaturan Akun */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Akun</Text>
          <View style={styles.sectionBody}>
            <MenuItem icon="person" title="Ubah Nama Profil" onPress={() => setModalVisible(true)} />
            <MenuItem icon="lock-closed" title="Ganti Kata Sandi" onPress={() => Alert.alert("Info", "Fitur Ganti Sandi")} />
          </View>
        </View>

        {/* SECTION 2: Preferensi */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferensi</Text>
          <View style={styles.sectionBody}>
            <MenuItem 
              icon="moon" 
              title="Mode Gelap" 
              rightElement={<Switch value={isDarkMode} onValueChange={setIsDarkMode} />} 
            />
            <MenuItem 
              icon="notifications" 
              title="Notifikasi" 
              rightElement={<Switch value={isNotifEnabled} onValueChange={setIsNotifEnabled} />} 
            />
          </View>
        </View>

        {/* SECTION 3: Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Area Berbahaya</Text>
          <View style={styles.sectionBody}>
            <MenuItem icon="log-out" title="Keluar" color="#FF9500" onPress={handleLogout} />
            <MenuItem icon="trash" title="Hapus Akun" color="#FF3B30" onPress={handleDeleteAccount} />
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.versionText}>Celengan App v1.2.0</Text>
        </View>
        <View style={{height: 50}} />
      </ScrollView>

      {/* MODAL EDIT PROFIL */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Ubah Nama</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.label}>Nama Lengkap</Text>
            <TextInput 
              style={styles.input} 
              value={newName} 
              onChangeText={setNewName}
              autoFocus
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSaveName}>
              <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  header: { alignItems: 'center', paddingVertical: 30, backgroundColor: '#fff', marginBottom: 20 },
  avatarContainer: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#E1F5FE', justifyContent: 'center', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#f0f0f0' },
  avatarText: { fontSize: 36, fontWeight: 'bold', color: '#007AFF' },
  editAvatarBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#007AFF', width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
  name: { fontSize: 24, fontWeight: 'bold', color: '#000' },
  email: { fontSize: 14, color: '#888', marginBottom: 8 },
  statusBadge: { backgroundColor: '#FFD70033', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginTop: 4 },
  statusText: { fontSize: 12, color: '#B8860B', fontWeight: '800' },
  
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 13, fontWeight: '600', color: '#666', textTransform: 'uppercase', marginLeft: 16, marginBottom: 8 },
  sectionBody: { backgroundColor: '#fff', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#E5E5EA' },
  
  menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#F2F2F7' },
  menuLeft: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: { width: 34, height: 34, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  menuText: { fontSize: 16 },
  
  footer: { alignItems: 'center', marginBottom: 20 },
  versionText: { fontSize: 12, color: '#aaa' },

  // Styles Modal
  modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, minHeight: 300 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  label: { fontSize: 14, fontWeight: '600', color: '#666', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 14, fontSize: 16, marginBottom: 24, backgroundColor: '#F9F9F9' },
  saveButton: { backgroundColor: '#007AFF', padding: 16, borderRadius: 12, alignItems: 'center' },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});