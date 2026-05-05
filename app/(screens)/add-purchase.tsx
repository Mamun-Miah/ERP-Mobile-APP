import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert, Modal, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Trash2, ChevronRight, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const MOCK_SUPPLIERS = [
  { id: 'p-2', name: 'ABC Suppliers', balance: 600000 },
  { id: 'p-4', name: 'Global Distributors', balance: 500000 },
];

const MOCK_ITEMS = [
  { id: 'item-1', name: 'Mum Water 1L', purchasePrice: 2200, unit: 'pcs', stock: 150 },
  { id: 'item-2', name: 'Rice (5kg)', purchasePrice: 38000, unit: 'bag', stock: 50 },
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

export default function AddPurchaseScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [purchaseNo] = useState(`PUR-${Math.floor(Math.random() * 9000) + 1000}`);
  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);
  const [lines, setLines] = useState<BillingLine[]>([]);
  const [showSuppliers, setShowSuppliers] = useState(false);
  const [showItems, setShowItems] = useState(false);
  const [discount, setDiscount] = useState('0');
  const [tax, setTax] = useState('0');
  const [paidAmt, setPaidAmt] = useState('');
  const [fullyPaid, setFullyPaid] = useState(false);

  const supplier = MOCK_SUPPLIERS.find(s => s.id === selectedSupplier);
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  const total = subtotal - (parseFloat(discount) || 0) + (parseFloat(tax) || 0);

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
    Alert.alert('Success', 'Purchase recorded successfully');
    router.back();
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}><ArrowLeft size={20} color="#111827" /></Pressable>
        <Text style={s.hTitle}>Add Purchase</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.topInfo}>
          <View style={s.infoGrp}>
            <Text style={s.lbl}>Purchase No.</Text>
            <TextInput style={s.inputReadOnly} value={purchaseNo} editable={false} />
          </View>
          <View style={s.infoGrp}>
            <Text style={s.lbl}>Date</Text>
            <TextInput style={s.input} value={new Date().toLocaleDateString()} />
          </View>
        </View>

        <Pressable style={s.picker} onPress={() => setShowSuppliers(true)}>
          <View style={{ flex: 1 }}>
            <Text style={s.lbl}>Supplier</Text>
            <Text style={s.pickerVal}>{supplier ? supplier.name : 'Select Supplier'}</Text>
          </View>
          <ChevronRight size={18} color="#9ca3af" />
        </Pressable>

        <View style={s.section}>
          <View style={s.secHead}>
            <Text style={s.secTitle}>Items</Text>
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

        {lines.length > 0 && (
          <View style={s.summary}>
            <View style={s.sumRow}><Text style={s.sumLbl}>Subtotal</Text><Text style={s.sumVal}>৳{subtotal.toLocaleString()}</Text></View>
            <View style={s.sumRow}>
              <Text style={s.sumLbl}>Discount</Text>
              <TextInput style={s.sumInput} value={discount} onChangeText={setDiscount} keyboardType="numeric" />
            </View>
            <View style={s.sumRow}>
              <Text style={s.sumLbl}>Tax</Text>
              <TextInput style={s.sumInput} value={tax} onChangeText={setTax} keyboardType="numeric" />
            </View>
            <View style={[s.sumRow, s.totalRow]}>
              <Text style={s.totalLbl}>Total Amount</Text>
              <Text style={s.totalVal}>৳{total.toLocaleString()}</Text>
            </View>

            <View style={s.paySection}>
              <View style={s.fullyPaid}>
                <Text style={s.payLbl}>Mark as fully paid</Text>
                <Switch value={fullyPaid} onValueChange={setFullyPaid} trackColor={{ false: '#e5e7eb', true: '#f59e0b' }} />
              </View>
              {!fullyPaid && (
                <View style={s.payInputGrp}>
                  <Text style={s.lbl}>Paid Amount</Text>
                  <TextInput style={s.input} value={paidAmt} onChangeText={setPaidAmt} keyboardType="numeric" placeholder="0" />
                </View>
              )}
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={[s.saveBtn, lines.length === 0 && s.saveBtnOff]} onPress={handleSave} disabled={lines.length === 0}>
          <Text style={s.saveBtnTxt}>Save Purchase — ৳{total.toLocaleString()}</Text>
        </Pressable>
      </View>

      <Modal visible={showSuppliers} transparent animationType="slide">
        <View style={s.modalWrap}>
          <View style={s.modalInner}>
            <Text style={s.modalTitle}>Select Supplier</Text>
            {MOCK_SUPPLIERS.map(s_item => (
              <Pressable key={s_item.id} style={s.modalItem} onPress={() => { setSelectedSupplier(s_item.id); setShowSuppliers(false); }}>
                <Text style={s.mItemTxt}>{s_item.name}</Text>
                {selectedSupplier === s_item.id && <Check size={18} color="#f59e0b" />}
              </Pressable>
            ))}
            <Pressable style={s.mClose} onPress={() => setShowSuppliers(false)}><Text style={s.mCloseTxt}>Close</Text></Pressable>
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
                  <Text style={s.mItemSub}>Stock: {i_item.stock} {i_item.unit}</Text>
                </View>
                <Text style={s.mItemPrice}>৳{i_item.purchasePrice}</Text>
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
  summary: { paddingHorizontal: 16, gap: 8 },
  sumRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sumLbl: { fontSize: 14, color: '#4b5563' },
  sumVal: { fontSize: 14, fontWeight: '600', color: '#111827' },
  sumInput: { width: 80, height: 32, backgroundColor: '#ffffff', borderRadius: 6, borderWidth: 1, borderColor: '#e5e7eb', textAlign: 'right', paddingHorizontal: 8, fontSize: 12 },
  totalRow: { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  totalLbl: { fontSize: 16, fontWeight: '700', color: '#111827' },
  totalVal: { fontSize: 20, fontWeight: '800', color: '#d97706' },
  paySection: { marginTop: 16, backgroundColor: '#ffffff', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  fullyPaid: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  payLbl: { fontSize: 14, fontWeight: '600', color: '#111827' },
  payInputGrp: { marginTop: 12 },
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
  mItemPrice: { fontSize: 14, fontWeight: '700', color: '#111827' },
  mClose: { marginTop: 16, alignItems: 'center', padding: 12 },
  mCloseTxt: { color: '#f59e0b', fontWeight: '700' },
});
