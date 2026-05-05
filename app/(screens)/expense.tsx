import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Wallet, ChevronRight, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const MOCK_ACCOUNTS = [
  { id: 'acc-1', name: 'Cash in Hand', balance: 125000 },
  { id: 'acc-2', name: 'Dutch Bangla Bank', balance: 85000 },
];

const CATEGORIES = [
  'Rent', 'Electricity', 'Salaries', 'Transportation', 'Stationery', 'Internet', 'Marketing', 'Repairs', 'Taxes', 'Others'
];

export default function ExpenseScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedAcc, setSelectedAcc] = useState<string | null>(null);
  const [showCats, setShowCats] = useState(false);
  const [showAccs, setShowAccs] = useState(false);

  const acc = MOCK_ACCOUNTS.find(a => a.id === selectedAcc);

  const handleSave = () => {
    if (!category || !amount || !selectedAcc) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }
    Alert.alert('Success', 'Expense saved successfully');
    router.back();
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}><ArrowLeft size={20} color="#111827" /></Pressable>
        <Text style={s.hTitle}>Add Expense</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.hero}>
          <Text style={s.heroLbl}>EXPENSE AMOUNT</Text>
          <Text style={s.heroAmt}>৳{amount || '0'}</Text>
        </View>

        <View style={s.form}>
          <Text style={s.lbl}>Category *</Text>
          <Pressable style={s.picker} onPress={() => setShowCats(true)}>
            <Text style={[s.pVal, !category && { color: '#9ca3af' }]}>{category || 'Select Category'}</Text>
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
        <Pressable style={[s.saveBtn, (!category || !amount || !selectedAcc) && s.saveBtnOff]} onPress={handleSave}>
          <Wallet size={18} color="#ffffff" style={{ marginRight: 8 }} />
          <Text style={s.saveBtnTxt}>Save Expense</Text>
        </Pressable>
      </View>

      <Modal visible={showCats} transparent animationType="slide">
        <View style={s.modalWrap}>
          <View style={s.modalInner}>
            <Text style={s.modalTitle}>Select Category</Text>
            <ScrollView style={{ maxHeight: 400 }}>
              {CATEGORIES.map(cat => (
                <Pressable key={cat} style={s.modalItem} onPress={() => { setCategory(cat); setShowCats(false); }}>
                  <Text style={s.mItemTxt}>{cat}</Text>
                  {category === cat && <Check size={18} color="#ef4444" />}
                </Pressable>
              ))}
            </ScrollView>
            <Pressable style={s.mClose} onPress={() => setShowCats(false)}><Text style={s.mCloseTxt}>Close</Text></Pressable>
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
  mClose: { marginTop: 16, alignItems: 'center', padding: 12 },
  mCloseTxt: { color: '#ef4444', fontWeight: '700' },
});
