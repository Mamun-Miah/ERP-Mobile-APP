import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Camera, Save, User, Building2, Phone, Mail, MapPin, Tag } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { Colors, Typography } from '../../lib/theme';

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const currentUser = useAppStore((s) => s.currentUser);
  const currentBusiness = useAppStore((s) => s.currentBusiness);
  const updateProfile = useAppStore((s) => s.updateProfile);

  const [name, setName] = useState(currentUser?.name ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [businessName, setBusinessName] = useState(currentBusiness?.name ?? '');
  const [businessAddress, setBusinessAddress] = useState(currentBusiness?.address ?? '');

  const phone = currentUser?.phone ?? '+880 1712-345678';
  const businessCategory = currentBusiness?.category ?? 'General Stores / Kirana';

  const getInitials = (n: string) =>
    n.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Name is required');
      return;
    }
    if (!businessName.trim()) {
      Alert.alert('Error', 'Business name is required');
      return;
    }

    updateProfile(
      { name: name.trim(), email: email.trim() || undefined },
      { name: businessName.trim(), address: businessAddress.trim() || undefined },
    );
    Alert.alert('Success', 'Profile updated successfully!');
    router.back();
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color={Colors.ink} />
        </Pressable>
        <Text style={s.headerTitle}>Edit Profile</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.avatarSection}>
          <View style={s.avatarBox}>
            <Text style={s.avatarTxt}>{getInitials(name || 'U')}</Text>
            <Pressable style={s.cameraBtn}>
              <Camera size={14} color={Colors.mint} />
            </Pressable>
          </View>
          <Text style={s.avatarHint}>Tap to change photo</Text>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Personal Information</Text>
          <View style={s.card}>
            <View style={s.inputGrp}>
              <View style={s.lblRow}><User size={12} color={Colors.inkMuted} style={{ marginRight: 4 }} /><Text style={s.lbl}>Full Name</Text></View>
              <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={Colors.inkMuted} />
            </View>

            <View style={s.inputGrp}>
              <View style={s.lblRow}><Phone size={12} color={Colors.inkMuted} style={{ marginRight: 4 }} /><Text style={s.lbl}>Phone Number</Text></View>
              <TextInput style={[s.input, s.readOnly]} value={phone} editable={false} />
              <Text style={s.hint}>Phone number cannot be changed</Text>
            </View>

            <View style={s.inputGrp}>
              <View style={s.lblRow}><Mail size={12} color={Colors.inkMuted} style={{ marginRight: 4 }} /><Text style={s.lbl}>Email Address</Text></View>
              <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="your@email.com" placeholderTextColor={Colors.inkMuted} keyboardType="email-address" autoCapitalize="none" />
            </View>
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Business Information</Text>
          <View style={s.card}>
            <View style={s.inputGrp}>
              <View style={s.lblRow}><Building2 size={12} color={Colors.inkMuted} style={{ marginRight: 4 }} /><Text style={s.lbl}>Business Name</Text></View>
              <TextInput style={s.input} value={businessName} onChangeText={setBusinessName} placeholder="Your business name" placeholderTextColor={Colors.inkMuted} />
            </View>

            <View style={s.inputGrp}>
              <View style={s.lblRow}><Tag size={12} color="#6b7280" style={{ marginRight: 4 }} /><Text style={s.lbl}>Business Category</Text></View>
              <TextInput style={[s.input, s.readOnly]} value={businessCategory} editable={false} />
              <Text style={s.hint}>Category cannot be changed after setup</Text>
            </View>

            <View style={s.inputGrp}>
              <View style={s.lblRow}><MapPin size={12} color={Colors.inkMuted} style={{ marginRight: 4 }} /><Text style={s.lbl}>Business Address</Text></View>
              <TextInput style={s.input} value={businessAddress} onChangeText={setBusinessAddress} placeholder="Street, City, District" placeholderTextColor={Colors.inkMuted} />
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={s.saveBtn} onPress={handleSave}>
          <Save size={16} color="#ffffff" style={{ marginRight: 8 }} />
          <Text style={s.saveTxt}>Save Changes</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: Colors.cream, borderBottomWidth: 1, borderBottomColor: Colors.paper },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { ...Typography.sectionHeader, flex: 1 },
  scroll: { paddingBottom: 100 },
  avatarSection: { alignItems: 'center', paddingVertical: 24 },
  avatarBox: { width: 96, height: 96, borderRadius: 24, backgroundColor: Colors.forest, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.forest, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  avatarTxt: { fontSize: 32, fontWeight: '700', color: Colors.cream, fontFamily: 'Inter_700Bold' },
  cameraBtn: { position: 'absolute', bottom: -4, right: -4, width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.cream, borderWidth: 2, borderColor: Colors.forest, alignItems: 'center', justifyContent: 'center' },
  avatarHint: { ...Typography.labelMini, color: Colors.inkMuted, marginTop: 12 },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { ...Typography.overline, fontSize: 10, marginBottom: 12, letterSpacing: 1 },
  card: { backgroundColor: Colors.cream, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: Colors.paper },
  inputGrp: { marginBottom: 16 },
  lblRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  lbl: { ...Typography.labelMini, fontSize: 10, color: Colors.inkMuted },
  input: { height: 44, borderBottomWidth: 1, borderBottomColor: Colors.paper, ...Typography.body, paddingVertical: 0 },
  readOnly: { color: Colors.inkMuted },
  hint: { ...Typography.labelMini, fontSize: 9, color: Colors.inkMuted, marginTop: 4 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: Colors.cream, borderTopWidth: 1, borderTopColor: Colors.paper, padding: 16 },
  saveBtn: { height: 48, backgroundColor: Colors.forest, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  saveTxt: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.cream },
});
