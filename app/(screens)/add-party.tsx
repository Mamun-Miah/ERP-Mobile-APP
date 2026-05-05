import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Camera } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CURRENCY_SYMBOL } from '../../lib/constants';

export default function AddPartyScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [partyType, setPartyType] = useState<'customer' | 'supplier' | 'both'>('customer');
  const [openingBalance, setOpeningBalance] = useState('');
  const [balanceDate, setBalanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [balanceDirection, setBalanceDirection] = useState<'to_receive' | 'to_give'>('to_receive');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [taxNumber, setTaxNumber] = useState('');
  const [activeTab, setActiveTab] = useState<'credit'|'additional'>('credit');

  const canSave = name.trim().length >= 2;

  const initials = name ? name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase() : '?';

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Add New Party</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={s.avatarWrap}>
          <View style={s.avatarInner}>
            <View style={s.avatarCircle}>
              <Text style={s.avatarTxt}>{initials}</Text>
            </View>
            <View style={s.cameraBadge}>
              <Camera size={14} color="#fff" />
            </View>
          </View>
        </View>

        {/* Basic Info */}
        <View style={s.section}>
          <View style={s.inputGroup}>
            <Text style={s.label}>Party Name *</Text>
            <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Enter name" placeholderTextColor="#9ca3af" />
          </View>
          <View style={s.inputGroup}>
            <Text style={s.label}>Phone Number</Text>
            <TextInput style={s.input} value={phone} onChangeText={setPhone} placeholder="+880" placeholderTextColor="#9ca3af" keyboardType="phone-pad" />
          </View>
        </View>

        {/* Party Type */}
        <View style={s.section}>
          <Text style={s.label}>Party Type</Text>
          <View style={s.segmentRow}>
            {(['customer', 'supplier', 'both'] as const).map((type) => {
              const isActive = partyType === type;
              return (
                <Pressable key={type} onPress={() => setPartyType(type)} style={[s.segmentBtn, isActive && s.segmentBtnActive]}>
                  <Text style={[s.segmentTxt, isActive && s.segmentTxtActive]}>{type === 'both' ? 'Both' : type}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Tabs */}
        <View style={s.tabsWrap}>
          <View style={s.tabsRow}>
            <Pressable onPress={() => setActiveTab('credit')} style={[s.tabBtn, activeTab === 'credit' && s.tabBtnActive]}>
              <Text style={[s.tabTxt, activeTab === 'credit' && s.tabTxtActive]}>Credit Info</Text>
            </Pressable>
            <Pressable onPress={() => setActiveTab('additional')} style={[s.tabBtn, activeTab === 'additional' && s.tabBtnActive]}>
              <Text style={[s.tabTxt, activeTab === 'additional' && s.tabTxtActive]}>Additional Details</Text>
            </Pressable>
          </View>

          {activeTab === 'credit' && (
            <View style={s.tabContent}>
              <View style={s.inputGroup}>
                <Text style={s.label}>Opening Balance ({CURRENCY_SYMBOL})</Text>
                <TextInput style={s.input} value={openingBalance} onChangeText={setOpeningBalance} placeholder="0" placeholderTextColor="#9ca3af" keyboardType="numeric" />
              </View>
              <View style={s.inputGroup}>
                <Text style={s.label}>As of Date</Text>
                <TextInput style={s.input} value={balanceDate} onChangeText={setBalanceDate} placeholder="YYYY-MM-DD" placeholderTextColor="#9ca3af" />
              </View>
              <View style={s.inputGroup}>
                <Text style={s.label}>Balance Direction</Text>
                <View style={s.segmentRow}>
                  <Pressable onPress={() => setBalanceDirection('to_receive')} style={[s.directionBtn, balanceDirection === 'to_receive' && s.directionBtnReceive]}>
                    <Text style={[s.directionTxt, balanceDirection === 'to_receive' && s.directionTxtReceive]}>To Receive</Text>
                  </Pressable>
                  <Pressable onPress={() => setBalanceDirection('to_give')} style={[s.directionBtn, balanceDirection === 'to_give' && s.directionBtnGive]}>
                    <Text style={[s.directionTxt, balanceDirection === 'to_give' && s.directionTxtGive]}>To Give</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'additional' && (
            <View style={s.tabContent}>
              <View style={s.inputGroup}>
                <Text style={s.label}>Address</Text>
                <TextInput style={s.input} value={address} onChangeText={setAddress} placeholder="Enter address" placeholderTextColor="#9ca3af" />
              </View>
              <View style={s.inputGroup}>
                <Text style={s.label}>Email</Text>
                <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="Enter email" placeholderTextColor="#9ca3af" keyboardType="email-address" autoCapitalize="none" />
              </View>
              <View style={s.inputGroup}>
                <Text style={s.label}>GST / Tax Number</Text>
                <TextInput style={s.input} value={taxNumber} onChangeText={setTaxNumber} placeholder="Enter tax number" placeholderTextColor="#9ca3af" />
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky Save Button */}
      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable onPress={() => { if(canSave) router.back(); }} style={[s.saveBtn, !canSave && s.saveBtnDisabled]}>
          <Text style={s.saveBtnTxt}>Add New Party</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827' },
  scroll: { paddingBottom: 100 },
  avatarWrap: { alignItems: 'center', marginVertical: 24 },
  avatarInner: { position: 'relative' },
  avatarCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#d1fae5', alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { fontSize: 24, fontWeight: '700', color: '#047857' },
  cameraBadge: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: '#059669', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#f9fafb' },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  inputGroup: { marginBottom: 12 },
  label: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 6 },
  input: { height: 44, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, paddingHorizontal: 12, fontSize: 14, color: '#111827' },
  segmentRow: { flexDirection: 'row', gap: 8 },
  segmentBtn: { flex: 1, paddingVertical: 10, borderRadius: 8, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center' },
  segmentBtnActive: { backgroundColor: '#059669', borderColor: '#059669' },
  segmentTxt: { fontSize: 12, fontWeight: '500', color: '#6b7280', textTransform: 'capitalize' },
  segmentTxtActive: { color: '#ffffff' },
  directionBtn: { flex: 1, paddingVertical: 12, borderRadius: 8, backgroundColor: '#ffffff', borderWidth: 2, borderColor: '#e5e7eb', alignItems: 'center' },
  directionBtnReceive: { backgroundColor: '#ecfdf5', borderColor: '#10b981' },
  directionTxtReceive: { color: '#047857', fontWeight: '600' },
  directionBtnGive: { backgroundColor: '#fef2f2', borderColor: '#ef4444' },
  directionTxtGive: { color: '#b91c1c', fontWeight: '600' },
  directionTxt: { fontSize: 12, fontWeight: '500', color: '#6b7280' },
  tabsWrap: { paddingHorizontal: 16, marginTop: 8 },
  tabsRow: { flexDirection: 'row', backgroundColor: '#f3f4f6', borderRadius: 8, padding: 4, marginBottom: 16 },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  tabBtnActive: { backgroundColor: '#ffffff', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  tabTxt: { fontSize: 12, fontWeight: '500', color: '#6b7280' },
  tabTxtActive: { color: '#111827', fontWeight: '600' },
  tabContent: { flex: 1 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  saveBtn: { backgroundColor: '#059669', height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { backgroundColor: '#9ca3af', opacity: 0.7 },
  saveBtnTxt: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});
