import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Trash2, ChevronRight, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const MOCK_SUPPLIERS = [
  { id: 'p-2', name: 'ABC Suppliers', balance: 600000 },
  { id: 'p-4', name: 'Global Distributors', balance: 500000 },
];

const MOCK_ITEMS = [
  { id: 'item-1', name: 'Mum Water 1L', purchasePrice: 2200, unit: 'pcs' },
  { id: 'item-2', name: 'Rice (5kg)', purchasePrice: 38000, unit: 'bag' },
];

interface BillingLine {
  id: string;
  itemId: string;
  itemName: string;
  quantity: number;
  unit: string;
  rate: number;
  total: number;
}

export default function PurchaseReturnScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [returnNo] = useState(`PRT-${Math.floor(Math.random() * 9000) + 1000}`);
  const [selectedParty, setSelectedParty] = useState<string | null>(null);
  const [lines, setLines] = useState<BillingLine[]>([]);
  const [showParties, setShowParties] = useState(false);
  const [showItems, setShowItems] = useState(false);

  const party = MOCK_SUPPLIERS.find(p => p.id === selectedParty);
  const total = lines.reduce((sum, l) => sum + l.total, 0);

  const handleAddItem = (item: any) => {
    const newLine = {
      id: Math.random().toString(),
      itemId: item.id,
      itemName: item.name,
      quantity: 1,
      unit: item.unit,
      rate: item.purchasePrice,
      total: item.purchasePrice,
    };
    setLines([...lines, newLine]);
    setShowItems(false);
  };

  const handleSave = () => {
    if (lines.length === 0) {
      Alert.alert('Error', 'Please add at least one item');
      return;
    }
    Alert.alert('Success', 'Purchase Return recorded successfully');
    router.back();
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}><ArrowLeft size={20} color="#111827" /></Pressable>
        <Text style={s.hTitle}>Purchase Return</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.topInfo}>
          <View style={s.infoGrp}>
            <Text style={s.lbl}>Return No.</Text>
            <TextInput style={s.inputReadOnly} value={returnNo} editable={false} />
          </View>
          <View style={s.infoGrp}>
            <Text style={s.lbl}>Date</Text>
            <TextInput style={s.input} value={new Date().toLocaleDateString()} />
          </View>
        </View>

        <Pressable style={s.picker} onPress={() => setShowParties(true)}>
          <View style={{ flex: 1 }}>
            <Text style={s.lbl}>Supplier</Text>
            <Text style={s.pickerVal}>{party ? party.name : 'Select Supplier'}</Text>
          </View>
          <ChevronRight size={18} color="#9ca3af" />
        </Pressable>

        <View style={s.section}>
          <View style={s.secHead}>
            <Text style={s.secTitle}>Returned Items</Text>
            <Pressable style={s.addBtn} onPress={() => setShowItems(true)}>
              <Plus size={16} color="#ffffff" />
              <Text style={s.addBtnTxt}>Add Item</Text>
            </Pressable>
          </View>

          {lines.map(line => (
            <View key={line.id} style={s.lineItem}>
              <View style={{ flex: 1 }}>
                <Text style={s.lineName}>{line.itemName}</Text>
                <Text style={s.lineSub}>{line.quantity} {line.unit} × ৳{line.rate.toLocaleString()}</Text>
              </View>
              <Text style={s.lineTotal}>৳{line.total.toLocaleString()}</Text>
              <Pressable onPress={() => setLines(lines.filter(l => l.id !== line.id))} style={s.delBtn}>
                <Trash2 size={16} color="#ef4444" />
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={[s.saveBtn, lines.length === 0 && s.saveBtnOff]} onPress={handleSave}>
          <Text style={s.saveBtnTxt}>Save Purchase Return — ৳{total.toLocaleString()}</Text>
        </Pressable>
      </View>

      <Modal visible={showParties} transparent animationType="slide">
        <View style={s.modalWrap}>
          <View style={s.modalInner}>
            <Text style={s.modalTitle}>Select Supplier</Text>
            {MOCK_SUPPLIERS.map(p_item => (
              <Pressable key={p_item.id} style={s.modalItem} onPress={() => { setSelectedParty(p_item.id); setShowParties(false); }}>
                <Text style={s.mItemTxt}>{p_item.name}</Text>
                {selectedParty === p_item.id && <Check size={18} color="#f59e0b" />}
              </Pressable>
            ))}
            <Pressable style={s.mClose} onPress={() => setShowParties(false)}><Text style={s.mCloseTxt}>Close</Text></Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={showItems} transparent animationType="slide">
        <View style={s.modalWrap}>
          <View style={s.modalInner}>
            <Text style={s.modalTitle}>Add Item</Text>
            {MOCK_ITEMS.map(i_item => (
              <Pressable key={i_item.id} style={s.modalItem} onPress={() => handleAddItem(i_item)}>
                <View>
                  <Text style={s.mItemTxt}>{i_item.name}</Text>
                  <Text style={s.mItemSub}>Cost: ৳{i_item.purchasePrice.toLocaleString()}</Text>
                </View>
              </Pressable>
            ))}
            <Pressable style={s.mClose} onPress={() => setShowItems(false)}><Text style={s.mCloseTxt}>Close</Text></Pressable>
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
  topInfo: { flexDirection: 'row', padding: 16, gap: 12 },
  infoGrp: { flex: 1 },
  lbl: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  input: { height: 40, backgroundColor: '#ffffff', borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', paddingHorizontal: 12, fontSize: 14 },
  inputReadOnly: { height: 40, backgroundColor: '#f3f4f6', borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', paddingHorizontal: 12, fontSize: 14, color: '#6b7280' },
  picker: { marginHorizontal: 16, marginBottom: 16, backgroundColor: '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 12, flexDirection: 'row', alignItems: 'center' },
  pickerVal: { fontSize: 14, fontWeight: '600', color: '#111827', marginTop: 2 },
  section: { paddingHorizontal: 16, marginBottom: 20 },
  secHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  secTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  addBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f59e0b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, gap: 4 },
  addBtnTxt: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
  lineItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', padding: 12, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: '#f3f4f6' },
  lineName: { fontSize: 14, fontWeight: '600', color: '#111827' },
  lineSub: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  lineTotal: { fontSize: 14, fontWeight: '700', color: '#111827', marginRight: 12 },
  delBtn: { padding: 4 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', padding: 16, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  saveBtn: { height: 48, backgroundColor: '#f59e0b', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveBtnOff: { opacity: 0.5 },
  saveBtnTxt: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  modalWrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalInner: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 16 },
  modalItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  mItemTxt: { fontSize: 14, fontWeight: '600', color: '#111827' },
  mItemSub: { fontSize: 12, color: '#6b7280' },
  mClose: { marginTop: 16, alignItems: 'center', padding: 12 },
  mCloseTxt: { color: '#f59e0b', fontWeight: '700' },
});
