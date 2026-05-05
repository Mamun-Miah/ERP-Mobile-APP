import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowDownLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, CURRENCY_SYMBOL } from '../../lib/constants';

const MOCK_PARTIES = [
  { id: 'p-1', name: 'Rahim Store', balance: 200000, direction: 'to_receive' },
  { id: 'p-3', name: 'Karim Traders', balance: 350000, direction: 'to_receive' },
  { id: 'p-4', name: 'Naime Sheikh', balance: 50000, direction: 'to_receive' },
];

const MOCK_ACCOUNTS = [
  { id: 'acc-1', name: 'Cash in Hand', type: 'cash', balance: 125000 },
  { id: 'acc-2', name: 'Dutch Bangla Bank', type: 'bank', balance: 85000 },
  { id: 'acc-3', name: 'bKash', type: 'mobile_wallet', balance: 40000 },
];

export default function PaymentInScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [selectedParty, setSelectedParty] = useState<string | null>(null);
  const [showPartyPicker, setShowPartyPicker] = useState(false);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [showAccountPicker, setShowAccountPicker] = useState(false);
  const [notes, setNotes] = useState('');

  const party = MOCK_PARTIES.find((p) => p.id === selectedParty);
  const account = MOCK_ACCOUNTS.find((a) => a.id === selectedAccount);
  const canSave = selectedParty && parseFloat(amount) > 0 && selectedAccount;

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Payment In</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Amount Display */}
        <View style={s.amountCard}>
          <Text style={s.amountLabel}>RECEIVING AMOUNT</Text>
          <Text style={s.amountValue}>{CURRENCY_SYMBOL} {amount || '0'}</Text>
        </View>

        <View style={s.inputGroup}>
          <Text style={s.label}>Party *</Text>
          <Pressable onPress={() => setShowPartyPicker(true)} style={s.selectBtn}>
            {party ? (
              <View>
                <Text style={s.selectTxt}>{party.name}</Text>
                <Text style={s.selectSubTxt}>Owes you: {formatAmount(party.balance)}</Text>
              </View>
            ) : (
              <Text style={[s.selectTxt, { color: '#9ca3af' }]}>Select Party</Text>
            )}
          </Pressable>
        </View>

        <View style={s.inputGroup}>
          <Text style={s.label}>Amount ({CURRENCY_SYMBOL}) *</Text>
          <TextInput style={[s.input, s.inputLg]} value={amount} onChangeText={setAmount} placeholder="Enter amount" keyboardType="numeric" />
        </View>

        <View style={s.inputGroup}>
          <Text style={s.label}>Date</Text>
          <TextInput style={s.input} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
        </View>

        <View style={s.inputGroup}>
          <Text style={s.label}>Payment Account *</Text>
          <Pressable onPress={() => setShowAccountPicker(true)} style={s.selectBtn}>
            {account ? (
              <View style={s.rowBetween}>
                <Text style={s.selectTxt}>{account.name}</Text>
                <Text style={s.selectSubTxtAcc}>Balance: {formatAmount(account.balance)}</Text>
              </View>
            ) : (
              <Text style={[s.selectTxt, { color: '#9ca3af' }]}>Select Account</Text>
            )}
          </Pressable>
        </View>

        <View style={s.inputGroup}>
          <Text style={s.label}>Notes</Text>
          <TextInput style={s.input} value={notes} onChangeText={setNotes} placeholder="Add notes..." />
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable disabled={!canSave} onPress={() => router.back()} style={[s.saveBtn, !canSave && s.saveBtnDisabled]}>
          <ArrowDownLeft size={16} color="#fff" style={{ marginRight: 8 }} />
          <Text style={s.saveBtnTxt}>Save Payment In</Text>
        </Pressable>
      </View>

      <Modal visible={showPartyPicker} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowPartyPicker(false)}>
        <View style={[s.modalScreen, { paddingTop: Platform.OS === 'ios' ? 0 : insets.top }]}>
          <View style={s.modalHeader}>
            <Text style={s.modalTitle}>Select Party</Text>
            <Pressable onPress={() => setShowPartyPicker(false)}><Text style={s.modalClose}>Close</Text></Pressable>
          </View>
          <ScrollView>
            {MOCK_PARTIES.map((p) => (
              <Pressable key={p.id} onPress={() => { setSelectedParty(p.id); setShowPartyPicker(false); }} style={s.pickerItem}>
                <Text style={s.pickerItemTitle}>{p.name}</Text>
                <Text style={s.pickerItemSub}>Owes you: {formatAmount(p.balance)}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>

      <Modal visible={showAccountPicker} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowAccountPicker(false)}>
        <View style={[s.modalScreen, { paddingTop: Platform.OS === 'ios' ? 0 : insets.top }]}>
          <View style={s.modalHeader}>
            <Text style={s.modalTitle}>Select Account</Text>
            <Pressable onPress={() => setShowAccountPicker(false)}><Text style={s.modalClose}>Close</Text></Pressable>
          </View>
          <ScrollView>
            {MOCK_ACCOUNTS.map((a) => (
              <Pressable key={a.id} onPress={() => { setSelectedAccount(a.id); setShowAccountPicker(false); }} style={s.pickerItem}>
                <View style={s.rowBetween}>
                  <Text style={s.pickerItemTitle}>{a.name}</Text>
                  <Text style={s.pickerItemSubAcc}>{formatAmount(a.balance)}</Text>
                </View>
                <Text style={s.pickerItemType}>{a.type.replace('_', ' ')}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 120 },
  amountCard: { backgroundColor: '#ecfdf5', borderWidth: 1, borderColor: '#d1fae5', borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 20 },
  amountLabel: { fontSize: 12, fontWeight: '600', color: '#059669', marginBottom: 4 },
  amountValue: { fontSize: 32, fontWeight: '700', color: '#047857' },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 6 },
  input: { height: 44, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, paddingHorizontal: 12, fontSize: 14, color: '#111827' },
  inputLg: { height: 48, fontSize: 18, fontWeight: '600' },
  selectBtn: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 12, minHeight: 44, justifyContent: 'center' },
  selectTxt: { fontSize: 14, fontWeight: '500', color: '#111827' },
  selectSubTxt: { fontSize: 12, color: '#059669', marginTop: 4 },
  selectSubTxtAcc: { fontSize: 12, color: '#6b7280' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  saveBtn: { backgroundColor: '#059669', height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  saveBtnDisabled: { backgroundColor: '#9ca3af', opacity: 0.7 },
  saveBtnTxt: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  modalScreen: { flex: 1, backgroundColor: '#f9fafb' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  modalTitle: { fontSize: 18, fontWeight: '600' },
  modalClose: { fontSize: 14, color: '#059669', fontWeight: '500' },
  pickerItem: { backgroundColor: '#ffffff', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  pickerItemTitle: { fontSize: 14, fontWeight: '500', color: '#111827' },
  pickerItemSub: { fontSize: 12, color: '#059669', marginTop: 4 },
  pickerItemSubAcc: { fontSize: 12, color: '#6b7280' },
  pickerItemType: { fontSize: 12, color: '#9ca3af', marginTop: 4, textTransform: 'capitalize' },
});
