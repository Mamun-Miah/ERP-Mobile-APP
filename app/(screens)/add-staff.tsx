import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, KeyboardAvoidingView, Platform, Alert, ActionSheetIOS } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, User, Phone, Mail, Briefcase } from 'lucide-react-native';
import { useRouter } from 'expo-router';

type StaffRole = 'Cashier' | 'Sales Person' | 'Manager';

export default function AddStaffScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [role, setRole] = useState<StaffRole | ''>('');
  const [email, setEmail] = useState('');

  const handleSave = () => {
    if (!fullName.trim()) {
      Alert.alert('Error', 'Please enter full name');
      return;
    }
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter phone number');
      return;
    }
    if (!role) {
      Alert.alert('Error', 'Please select a role');
      return;
    }
    Alert.alert('Success', 'Staff member added successfully!');
    router.back();
  };

  const handleRoleSelect = () => {
    const roles = ['Cashier', 'Sales Person', 'Manager', 'Cancel'];
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        { options: roles, cancelButtonIndex: 3 },
        (idx) => {
          if (idx !== 3) setRole(roles[idx] as StaffRole);
        }
      );
    } else {
      Alert.alert('Select Role', '', [
        { text: 'Cashier', onPress: () => setRole('Cashier') },
        { text: 'Sales Person', onPress: () => setRole('Sales Person') },
        { text: 'Manager', onPress: () => setRole('Manager') },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Add Staff</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.avBox}>
          <View style={s.avCircle}><User size={40} color="#059669" /></View>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Full Name <Text style={s.req}>*</Text></Text>
          <View style={s.inputWrap}>
            <User size={16} color="#9ca3af" style={s.iIcon} />
            <TextInput style={s.inputPl} placeholder="Enter full name" value={fullName} onChangeText={setFullName} placeholderTextColor="#9ca3af" />
          </View>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Phone Number <Text style={s.req}>*</Text></Text>
          <View style={s.inputWrap}>
            <Phone size={16} color="#9ca3af" style={s.iIcon} />
            <View style={s.prefix}><Text style={s.prefixTxt}>+880</Text></View>
            <TextInput style={[s.inputPl, { paddingLeft: 96 }]} placeholder="1XXX-XXXXXX" value={phoneNumber} onChangeText={setPhoneNumber} placeholderTextColor="#9ca3af" keyboardType="phone-pad" />
          </View>
        </View>

        <View style={s.formGrp}>
          <View style={s.lblRow}>
            <Briefcase size={14} color="#6b7280" style={{ marginRight: 4 }} />
            <Text style={s.lbl}>Role <Text style={s.req}>*</Text></Text>
          </View>
          <Pressable style={s.selectBtn} onPress={handleRoleSelect}>
            <Text style={[s.selectTxt, !role && { color: '#9ca3af' }]}>{role || 'Select role'}</Text>
          </Pressable>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Email <Text style={s.opt}>(optional)</Text></Text>
          <View style={s.inputWrap}>
            <Mail size={16} color="#9ca3af" style={s.iIcon} />
            <TextInput style={s.inputPl} placeholder="name@example.com" value={email} onChangeText={setEmail} placeholderTextColor="#9ca3af" keyboardType="email-address" autoCapitalize="none" />
          </View>
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={s.saveBtn} onPress={handleSave}>
          <Text style={s.saveTxt}>Save Staff Member</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 100 },
  avBox: { alignItems: 'center', marginBottom: 24 },
  avCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#d1fae5', alignItems: 'center', justifyContent: 'center' },
  formGrp: { marginBottom: 20 },
  lblRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  lbl: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 6 },
  req: { color: '#ef4444' },
  opt: { color: '#9ca3af', fontWeight: '400' },
  inputWrap: { position: 'relative', justifyContent: 'center' },
  iIcon: { position: 'absolute', left: 12, zIndex: 1 },
  inputPl: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 44, paddingLeft: 36, paddingRight: 16, fontSize: 14, color: '#111827' },
  prefix: { position: 'absolute', left: 36, top: 0, bottom: 0, justifyContent: 'center', borderRightWidth: 1, borderRightColor: '#e5e7eb', paddingRight: 8, zIndex: 1 },
  prefixTxt: { fontSize: 14, fontWeight: '500', color: '#6b7280' },
  selectBtn: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 44, justifyContent: 'center', paddingHorizontal: 16 },
  selectTxt: { fontSize: 14, color: '#111827' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#f3f4f6', padding: 16 },
  saveBtn: { height: 48, backgroundColor: '#059669', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveTxt: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
});
