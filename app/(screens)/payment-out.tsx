import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowUpRight, ChevronRight, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const MOCK_PARTIES = [
  { id: 'p-2', name: 'ABC Suppliers', balance: 600000 },
  { id: 'p-4', name: 'Global Distributors', balance: 500000 },
];

const MOCK_ACCOUNTS = [
  { id: 'acc-1', name: 'Cash in Hand', balance: 125000 },
  { id: 'acc-2', name: 'Dutch Bangla Bank', balance: 85000 },
];

export default function PaymentOutScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [selectedParty, setSelectedParty] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [selectedAcc, setSelectedAcc] = useState<string | null>(null);
  const [showParties, setShowParties] = useState(false);
  const [showAccs, setShowAccs] = useState(false);

  const party = MOCK_PARTIES.find(p => p.id === selectedParty);
  const acc = MOCK_ACCOUNTS.find(a => a.id === selectedAcc);

  const handleSave = () => {
    if (!selectedParty || !amount || !selectedAcc) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    Alert.alert('Success', 'Payment recorded successfully');
    router.back();
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}><ArrowLeft size={20} color="#111827" /></Pressable>
        <Text style={s.hTitle}>Payment Out</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.hero}>
          <Text style={s.heroLbl}>PAYING AMOUNT</Text>
          <Text style={s.heroAmt}>৳{amount || '0'}</Text>
        </View>

        <View style={s.form}>
          <Text style={s.lbl}>Party *</Text>
          <Pressable style={s.picker} onPress={() => setShowParties(true)}>
            <View style={{ flex: 1 }}>
              <Text style={[s.pVal, !party && { color: '#9ca3af' }]}>{party ? party.name : 'Select Party'}</Text>
              {party && <Text style={s.pSubRed}>Balance Due: ৳{party.balance.toLocaleString()}</Text>}
            </View>
            <ChevronRight size={18} color="#9ca3af" />
          </Pressable>

          <Text style={s.lbl}>Amount (৳) *</Text>
          <TextInput
            style={s.inputAmt}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="0"
          />

          <Text style={s.lbl}>Date</Text>
          <TextInput style={s.input} value={new Date().toLocaleDateString()} />

          <Text style={s.lbl}>Payment Account *</Text>
          <Pressable style={s.picker} onPress={() => setShowAccs(true)}>
            <View style={{ flex: 1 }}>
              <Text style={[s.pVal, !acc && { color: '#9ca3af' }]}>{acc ? acc.name : 'Select Account'}</Text>
              {acc && <Text style={s.pSub}>Balance: ৳{acc.balance.toLocaleString()}</Text>}
            </View>
            <ChevronRight size={18} color="#9ca3af" />
          </Pressable>

          <Text style={s.lbl}>Notes</Text>
          <TextInput style={s.input} placeholder="Add notes..." />
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={[s.saveBtn, (!selectedParty || !amount || !selectedAcc) && s.saveBtnOff]} onPress={handleSave}>
          <ArrowUpRight size={18} color="#ffffff" style={{ marginRight: 8 }} />
          <Text style={s.saveBtnTxt}>Save Payment Out</Text>
        </Pressable>
      </View>

      <Modal visible={showParties} transparent animationType="slide">
        <View style={s.modalWrap}>
          <View style={s.modalInner}>
            <Text style={s.modalTitle}>Select Party</Text>
            {MOCK_PARTIES.map(p_item => (
              <Pressable key={p_item.id} style={s.modalItem} onPress={() => { setSelectedParty(p_item.id); setShowParties(false); }}>
                <View>
                  <Text style={s.mItemTxt}>{p_item.name}</Text>
                  <Text style={s.mItemSubRed}>৳{p_item.balance.toLocaleString()}</Text>
                </View>
                {selectedParty === p_item.id && <Check size={18} color="#ef4444" />}
              </Pressable>
            ))}
            <Pressable style={s.mClose} onPress={() => setShowParties(false)}><Text style={s.mCloseTxt}>Close</Text></Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={showAccs} transparent animationType="slide">
        <View style={s.modalWrap}>
          <View style={s.modalInner}>
            <Text style={s.modalTitle}>Select Account</Text>
            {MOCK_ACCOUNTS.map(a_item => (
              <Pressable key={a_item.id} style={s.modalItem} onPress={() => { setSelectedAcc(a_item.id); setShowAccs(false); }}>
                <View>
                  <Text style={s.mItemTxt}>{a_item.name}</Text>
                  <Text style={s.mItemSub}>৳{a_item.balance.toLocaleString()}</Text>
                </View>
                {selectedAcc === a_item.id && <Check size={18} color="#ef4444" />}
              </Pressable>
            ))}
            <Pressable style={s.mClose} onPress={() => setShowAccs(false)}><Text style={s.mCloseTxt}>Close</Text></Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  hTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  scroll: { paddingBottom: 100 },
  hero: { backgroundColor: '#fef2f2', paddingVertical: 24, paddingHorizontal: 16, alignItems: 'center', margin: 16, borderRadius: 20, borderWidth: 1, borderColor: '#fee2e2' },
  heroLbl: { fontSize: 12, fontWeight: '600', color: '#ef4444', marginBottom: 4 },
  heroAmt: { fontSize: 32, fontWeight: '800', color: '#dc2626' },
  form: { paddingHorizontal: 16, gap: 12 },
  lbl: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 4 },
  picker: { backgroundColor: '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 12, flexDirection: 'row', alignItems: 'center' },
  pVal: { fontSize: 14, fontWeight: '500', color: '#111827' },
  pSub: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  pSubRed: { fontSize: 12, color: '#ef4444', marginTop: 2 },
  inputAmt: { height: 56, backgroundColor: '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', paddingHorizontal: 16, fontSize: 20, fontWeight: '700', color: '#111827' },
  input: { height: 44, backgroundColor: '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', paddingHorizontal: 16, fontSize: 14, color: '#111827' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', padding: 16, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  saveBtn: { height: 48, backgroundColor: '#ef4444', borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  saveBtnOff: { opacity: 0.5 },
  saveBtnTxt: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalInner: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 16 },
  modalItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  mItemTxt: { fontSize: 14, fontWeight: '600', color: '#111827' },
  mItemSub: { fontSize: 12, color: '#9ca3af' },
  mItemSubRed: { fontSize: 12, color: '#ef4444' },
  mClose: { marginTop: 16, alignItems: 'center', padding: 12 },
  mCloseTxt: { color: '#ef4444', fontWeight: '700' },
});
