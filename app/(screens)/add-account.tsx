import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Wallet, Building2, Smartphone } from 'lucide-react-native';
import { useRouter } from 'expo-router';

type AccountType = 'cash' | 'bank' | 'mobile_wallet';
const MOBILE_PROVIDERS = ['bKash', 'Nagad', 'Rocket'];

const TYPE_OPTIONS: { value: AccountType; label: string; icon: React.ElementType }[] = [
  { value: 'cash', label: 'Cash', icon: Wallet },
  { value: 'bank', label: 'Bank', icon: Building2 },
  { value: 'mobile_wallet', label: 'Mobile Wallet', icon: Smartphone },
];

export default function AddAccountScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [accountType, setAccountType] = useState<AccountType>('cash');
  const [accountName, setAccountName] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [provider, setProvider] = useState('');
  const [openingBalance, setOpeningBalance] = useState('');

  const isFormValid = () => {
    if (!accountName.trim()) return false;
    if (accountType === 'bank' && (!bankName.trim() || !accountNumber.trim())) return false;
    if (accountType === 'mobile_wallet' && !provider.trim()) return false;
    return true;
  };

  const handleSave = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Add Account</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.formGrp}>
          <Text style={s.lbl}>Account Type</Text>
          <View style={s.typeGrid}>
            {TYPE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isActive = accountType === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => setAccountType(opt.value)}
                  style={[s.typeBtn, isActive && s.typeBtnActive]}
                >
                  <Icon size={24} color={isActive ? '#059669' : '#9ca3af'} />
                  <Text style={[s.typeTxt, isActive && s.typeTxtActive]}>{opt.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Account Name</Text>
          <TextInput
            style={s.input}
            placeholder={
              accountType === 'cash' ? 'e.g. Cash in Hand' : accountType === 'bank' ? 'e.g. Savings Account' : 'e.g. bKash Personal'
            }
            value={accountName}
            onChangeText={setAccountName}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {accountType === 'bank' && (
          <>
            <View style={s.formGrp}>
              <Text style={s.lbl}>Bank Name</Text>
              <TextInput style={s.input} placeholder="e.g. Dutch Bangla Bank" value={bankName} onChangeText={setBankName} placeholderTextColor="#9ca3af" />
            </View>
            <View style={s.formGrp}>
              <Text style={s.lbl}>Account Number</Text>
              <TextInput style={s.input} placeholder="e.g. 1234567890" value={accountNumber} onChangeText={setAccountNumber} placeholderTextColor="#9ca3af" keyboardType="numeric" />
            </View>
          </>
        )}

        {accountType === 'mobile_wallet' && (
          <View style={s.formGrp}>
            <Text style={s.lbl}>Provider</Text>
            <View style={s.provGrid}>
              {MOBILE_PROVIDERS.map((p) => {
                const isActive = provider === p;
                return (
                  <Pressable
                    key={p}
                    onPress={() => setProvider(p)}
                    style={[s.provBtn, isActive && s.provBtnActive]}
                  >
                    <Text style={[s.provTxt, isActive && s.provTxtActive]}>{p}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        <View style={s.formGrp}>
          <Text style={s.lbl}>Opening Balance (৳)</Text>
          <TextInput
            style={s.input}
            placeholder="0"
            value={openingBalance}
            onChangeText={setOpeningBalance}
            placeholderTextColor="#9ca3af"
            keyboardType="numeric"
          />
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable
          style={[s.saveBtn, !isFormValid() && s.saveBtnDisabled]}
          onPress={handleSave}
          disabled={!isFormValid()}
        >
          <Text style={s.saveTxt}>Save Account</Text>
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
  formGrp: { marginBottom: 20 },
  lbl: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 8 },
  typeGrid: { flexDirection: 'row', gap: 8 },
  typeBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 12, borderWidth: 2, borderColor: '#e5e7eb', backgroundColor: '#ffffff', gap: 4 },
  typeBtnActive: { borderColor: '#10b981', backgroundColor: '#ecfdf5' },
  typeTxt: { fontSize: 12, fontWeight: '500', color: '#6b7280' },
  typeTxtActive: { color: '#047857' },
  input: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 48, paddingHorizontal: 16, fontSize: 14, color: '#111827' },
  provGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  provBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, borderWidth: 2, borderColor: '#e5e7eb', backgroundColor: '#ffffff' },
  provBtnActive: { borderColor: '#10b981', backgroundColor: '#ecfdf5' },
  provTxt: { fontSize: 14, fontWeight: '500', color: '#6b7280' },
  provTxtActive: { color: '#047857' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#f3f4f6', padding: 16 },
  saveBtn: { height: 48, backgroundColor: '#10b981', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { opacity: 0.5 },
  saveTxt: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
});
