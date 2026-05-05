import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Modal, Switch, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Info, Plus, Trash2, ChevronRight, Search, Minus, Check } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, CURRENCY_SYMBOL, toMinorUnits, toMajorUnits } from '../../lib/constants';

const MOCK_ITEMS = [
  { id: 'item-1', name: 'Mum Water 1L', salePrice: 3000, purchasePrice: 2200, unit: 'pcs', stock: 150, category: 'Beverages' },
  { id: 'item-2', name: 'Rice (5kg)', salePrice: 45000, purchasePrice: 38000, unit: 'bag', stock: 50, category: 'Grains' },
  { id: 'item-3', name: 'Sugar (1kg)', salePrice: 8000, purchasePrice: 6500, unit: 'kg', stock: 200, category: 'Grains' },
];

const MOCK_PARTIES = [
  { id: 'p-1', name: 'Rahim Store', phone: '+880 1711-111111', balance: 200000, direction: 'to_receive' },
  { id: 'p-2', name: 'ABC Suppliers', phone: '+880 1722-222222', balance: 600000, direction: 'to_give' },
];

interface BillingLine {
  id: string; itemId: string; itemName: string; quantity: number; unit: string; rate: number; discountPercent: number; discountAmount: number; total: number;
}

export default function AddSaleScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [invoiceNo] = useState(`INV-${String(Math.floor(Math.random() * 9000) + 1000)}`);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedParty, setSelectedParty] = useState<string | null>(null);
  
  const [showPartyPicker, setShowPartyPicker] = useState(false);
  const [showItemPicker, setShowItemPicker] = useState(false);
  const [partySearchQuery, setPartySearchQuery] = useState('');
  const [itemSearchQuery, setItemSearchQuery] = useState('');
  
  const [lines, setLines] = useState<BillingLine[]>([]);
  const [discount, setDiscount] = useState('');
  const [discountType, setDiscountType] = useState<'percent' | 'flat'>('percent');
  const [tax, setTax] = useState('');
  const [additionalCharges, setAdditionalCharges] = useState('');
  const [receivedAmount, setReceivedAmount] = useState('');
  const [fullyPaid, setFullyPaid] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'cash' | 'bank' | 'mobile_wallet'>('cash');
  const [notes, setNotes] = useState('');

  const [addItemQty, setAddItemQty] = useState('1');
  const [addItemRate, setAddItemRate] = useState('');
  const [selectedAddItem, setSelectedAddItem] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (!itemSearchQuery.trim()) return MOCK_ITEMS;
    const q = itemSearchQuery.toLowerCase();
    return MOCK_ITEMS.filter((i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
  }, [itemSearchQuery]);

  const filteredParties = useMemo(() => {
    if (!partySearchQuery.trim()) return MOCK_PARTIES;
    const q = partySearchQuery.toLowerCase();
    return MOCK_PARTIES.filter((p) => p.name.toLowerCase().includes(q) || p.phone.includes(q));
  }, [partySearchQuery]);

  const party = MOCK_PARTIES.find((p) => p.id === selectedParty);
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  
  const dVal = parseFloat(discount) || 0;
  const discountAmt = discountType === 'percent' ? Math.round((subtotal * dVal) / 100) : toMinorUnits(dVal);
  const tVal = parseFloat(tax) || 0;
  const taxAmt = Math.round(((subtotal - discountAmt) * tVal) / 100);
  const aVal = parseFloat(additionalCharges) || 0;
  
  const totalAmount = subtotal - discountAmt + taxAmt + toMinorUnits(aVal);
  const paidAmt = fullyPaid ? totalAmount : toMinorUnits(parseFloat(receivedAmount) || 0);
  const balanceDue = totalAmount - paidAmt;

  const handleAddItem = () => {
    if (!selectedAddItem) return;
    const item = MOCK_ITEMS.find((i) => i.id === selectedAddItem);
    if (!item) return;
    const qty = parseInt(addItemQty) || 1;
    const rate = addItemRate ? toMinorUnits(parseFloat(addItemRate)) : item.salePrice;
    const total = qty * rate;
    const newLine: BillingLine = {
      id: `line-${Date.now()}`, itemId: item.id, itemName: item.name, quantity: qty, unit: item.unit, rate, discountPercent: 0, discountAmount: 0, total,
    };
    setLines([...lines, newLine]);
    setShowItemPicker(false);
    setSelectedAddItem(null);
    setAddItemQty('1');
    setAddItemRate('');
    setItemSearchQuery('');
  };

  const handleUpdateQty = (lineId: string, delta: number) => {
    setLines((prev) => prev.map((l) => {
      if (l.id !== lineId) return l;
      const newQty = Math.max(1, l.quantity + delta);
      return { ...l, quantity: newQty, total: newQty * l.rate };
    }));
  };

  const handleRemoveLine = (id: string) => setLines(lines.filter((l) => l.id !== id));

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Add Sale</Text>
        <Pressable style={s.headerRight}><Info size={20} color="#6b7280" /></Pressable>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.row}>
          <View style={s.inputCol}>
            <Text style={s.label}>Invoice No.</Text>
            <TextInput style={[s.input, s.readOnly]} value={invoiceNo} editable={false} />
          </View>
          <View style={s.inputCol}>
            <Text style={s.label}>Date</Text>
            <TextInput style={s.input} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />
          </View>
        </View>

        <Pressable style={s.partyBox} onPress={() => { setShowPartyPicker(true); setPartySearchQuery(''); }}>
          <View style={s.partyInfo}>
            {party ? (
              <>
                <Text style={s.partyName}>{party.name}</Text>
                <Text style={[s.partyBal, { color: party.direction === 'to_receive' ? '#059669' : '#ef4444' }]}>
                  {party.direction === 'to_receive' ? 'Owes you' : 'You owe'}: {formatAmount(party.balance)}
                </Text>
              </>
            ) : (
              <Text style={s.partyPlaceholder}>Select Party (Optional)</Text>
            )}
          </View>
          <ChevronRight size={18} color="#9ca3af" />
        </Pressable>

        <View style={s.linesHeader}>
          <Text style={s.linesTitle}>LINE ITEMS</Text>
          {lines.length > 0 && <View style={s.badge}><Text style={s.badgeTxt}>{lines.length} items</Text></View>}
        </View>

        <Pressable style={s.addBtn} onPress={() => { setShowItemPicker(true); setItemSearchQuery(''); }}>
          <Plus size={16} color="#059669" style={{ marginRight: 8 }} />
          <Text style={s.addBtnTxt}>Add Items</Text>
        </Pressable>

        {lines.map((line) => (
          <View key={line.id} style={s.lineItem}>
            <View style={s.lineTop}>
              <View style={s.lineInfo}>
                <Text style={s.lineName}>{line.itemName}</Text>
                <Text style={s.lineRate}>{formatAmount(line.rate)} / {line.unit}</Text>
              </View>
              <Pressable onPress={() => handleRemoveLine(line.id)} style={s.delBtn}><Trash2 size={16} color="#f87171" /></Pressable>
            </View>
            <View style={s.lineBottom}>
              <View style={s.qtyControl}>
                <Pressable onPress={() => handleUpdateQty(line.id, -1)} style={s.qtyBtn}><Minus size={12} color="#374151" /></Pressable>
                <Text style={s.qtyTxt}>{line.quantity}</Text>
                <Pressable onPress={() => handleUpdateQty(line.id, 1)} style={s.qtyBtn}><Plus size={12} color="#374151" /></Pressable>
                <Text style={s.unitTxt}>{line.unit}</Text>
              </View>
              <Text style={s.lineTotal}>{formatAmount(line.total)}</Text>
            </View>
          </View>
        ))}

        {lines.length > 0 && (
          <View style={s.subtotalBox}>
            <Text style={s.subtotalTxt}>Subtotal</Text>
            <Text style={s.subtotalVal}>{formatAmount(subtotal)}</Text>
          </View>
        )}

        {lines.length > 0 && (
          <>
            <View style={s.card}>
              <View style={s.inputGroup}>
                <Text style={s.label}>Discount</Text>
                <View style={s.discountRow}>
                  <View style={s.discountToggle}>
                    <Pressable onPress={() => setDiscountType('percent')} style={[s.toggleBtn, discountType === 'percent' && s.toggleBtnActive]}><Text style={[s.toggleTxt, discountType === 'percent' && s.toggleTxtActive]}>%</Text></Pressable>
                    <Pressable onPress={() => setDiscountType('flat')} style={[s.toggleBtn, discountType === 'flat' && s.toggleBtnActive]}><Text style={[s.toggleTxt, discountType === 'flat' && s.toggleTxtActive]}>{CURRENCY_SYMBOL}</Text></Pressable>
                  </View>
                  <TextInput style={[s.input, { flex: 1 }]} value={discount} onChangeText={setDiscount} placeholder="0" keyboardType="numeric" />
                </View>
              </View>
              <View style={s.inputGroup}>
                <Text style={s.label}>Tax (%)</Text>
                <TextInput style={s.input} value={tax} onChangeText={setTax} placeholder="0" keyboardType="numeric" />
              </View>
              <View style={s.inputGroup}>
                <Text style={s.label}>Additional Charges ({CURRENCY_SYMBOL})</Text>
                <TextInput style={s.input} value={additionalCharges} onChangeText={setAdditionalCharges} placeholder="0" keyboardType="numeric" />
              </View>
            </View>

            <View style={s.card}>
              <View style={s.breakdownRow}><Text style={s.bdLabel}>Subtotal</Text><Text style={s.bdVal}>{formatAmount(subtotal)}</Text></View>
              {discountAmt > 0 && <View style={s.breakdownRow}><Text style={[s.bdLabel, { color: '#ef4444' }]}>Discount</Text><Text style={[s.bdVal, { color: '#ef4444' }]}>-{formatAmount(discountAmt)}</Text></View>}
              {taxAmt > 0 && <View style={s.breakdownRow}><Text style={s.bdLabel}>Tax</Text><Text style={s.bdVal}>+{formatAmount(taxAmt)}</Text></View>}
              {toMinorUnits(aVal) > 0 && <View style={s.breakdownRow}><Text style={s.bdLabel}>Additional Charges</Text><Text style={s.bdVal}>+{formatAmount(toMinorUnits(aVal))}</Text></View>}
              <View style={s.divider} />
              <View style={s.breakdownRow}><Text style={s.gtLabel}>Grand Total</Text><Text style={s.gtVal}>{formatAmount(totalAmount)}</Text></View>
            </View>

            <View style={s.card}>
              <View style={s.switchRow}>
                <Text style={s.labelBold}>Mark as fully paid</Text>
                <Switch value={fullyPaid} onValueChange={setFullyPaid} trackColor={{ true: '#10b981' }} />
              </View>
              {!fullyPaid && (
                <View style={s.inputGroup}>
                  <Text style={s.label}>Received Amount ({CURRENCY_SYMBOL})</Text>
                  <TextInput style={s.input} value={receivedAmount} onChangeText={setReceivedAmount} placeholder="0" keyboardType="numeric" />
                </View>
              )}
              <View style={s.breakdownRow}>
                <Text style={s.bdLabel}>Balance Due</Text>
                <Text style={[s.bdVal, { color: balanceDue > 0 ? '#ea580c' : '#059669', fontWeight: '700' }]}>{formatAmount(Math.max(0, balanceDue))}</Text>
              </View>
              <View style={s.inputGroup}>
                <Text style={[s.label, { marginTop: 12 }]}>Payment Mode</Text>
                <View style={s.pmRow}>
                  {(['cash', 'bank', 'mobile_wallet'] as const).map(mode => (
                    <Pressable key={mode} onPress={() => setPaymentMode(mode)} style={[s.pmBtn, paymentMode === mode && s.pmBtnActive]}>
                      {paymentMode === mode && <Check size={12} color="#fff" style={{ marginRight: 4 }} />}
                      <Text style={[s.pmTxt, paymentMode === mode && s.pmTxtActive]}>{mode === 'cash' ? 'Cash' : mode === 'bank' ? 'Bank' : 'Mobile'}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>Notes / Remarks</Text>
              <TextInput style={s.input} value={notes} onChangeText={setNotes} placeholder="Add notes..." />
            </View>
          </>
        )}
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable disabled={lines.length === 0} onPress={() => router.back()} style={[s.saveBtn, lines.length === 0 && s.saveBtnDisabled]}>
          <Text style={s.saveBtnTxt}>Save Sale — {formatAmount(totalAmount)}</Text>
        </Pressable>
      </View>

      {/* Pickers */}
      <Modal visible={showPartyPicker} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowPartyPicker(false)}>
        <View style={[s.modalScreen, { paddingTop: Platform.OS === 'ios' ? 0 : insets.top }]}>
          <View style={s.modalHeader}>
            <Text style={s.modalTitle}>Select Party</Text>
            <Pressable onPress={() => setShowPartyPicker(false)}><Text style={s.modalClose}>Close</Text></Pressable>
          </View>
          <View style={s.searchWrap}>
            <Search size={18} color="#9ca3af" style={s.searchIcon} />
            <TextInput style={s.searchInput} placeholder="Search parties..." value={partySearchQuery} onChangeText={setPartySearchQuery} />
          </View>
          <ScrollView>
            {filteredParties.map(p => (
              <Pressable key={p.id} onPress={() => { setSelectedParty(p.id); setShowPartyPicker(false); }} style={s.pickerItem}>
                <Text style={s.pickerItemTitle}>{p.name}</Text>
                <Text style={[s.pickerItemSub, { color: p.direction === 'to_receive' ? '#059669' : '#ef4444' }]}>{p.direction === 'to_receive' ? 'Owes you' : 'You owe'}: {formatAmount(p.balance)}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>

      <Modal visible={showItemPicker} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowItemPicker(false)}>
        <View style={[s.modalScreen, { paddingTop: Platform.OS === 'ios' ? 0 : insets.top }]}>
          <View style={s.modalHeader}>
            <Text style={s.modalTitle}>Add Item</Text>
            <Pressable onPress={() => setShowItemPicker(false)}><Text style={s.modalClose}>Close</Text></Pressable>
          </View>
          <View style={s.searchWrap}>
            <Search size={18} color="#9ca3af" style={s.searchIcon} />
            <TextInput style={s.searchInput} placeholder="Search items..." value={itemSearchQuery} onChangeText={setItemSearchQuery} />
          </View>
          <ScrollView style={{ flex: 1 }}>
            {filteredItems.map(item => (
              <Pressable key={item.id} onPress={() => { setSelectedAddItem(item.id); setAddItemRate(toMajorUnits(item.salePrice).toString()); }} style={[s.pickerItem, selectedAddItem === item.id && s.pickerItemActive]}>
                <View style={s.rowBetween}><Text style={s.pickerItemTitle}>{item.name}</Text><Text style={s.pickerItemSub}>Stock: {item.stock}</Text></View>
                <Text style={s.pickerItemSub}>{item.category} • Sale: {formatAmount(item.salePrice)} / {item.unit}</Text>
              </Pressable>
            ))}
          </ScrollView>
          {selectedAddItem && (
            <View style={[s.addItemBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
              <View style={s.row}>
                <View style={s.inputCol}>
                  <Text style={s.label}>Quantity</Text>
                  <TextInput style={s.input} value={addItemQty} onChangeText={setAddItemQty} keyboardType="numeric" />
                </View>
                <View style={s.inputCol}>
                  <Text style={s.label}>Rate ({CURRENCY_SYMBOL})</Text>
                  <TextInput style={s.input} value={addItemRate} onChangeText={setAddItemRate} keyboardType="numeric" />
                </View>
              </View>
              <Pressable onPress={handleAddItem} style={[s.saveBtn, { marginTop: 12 }]}><Text style={s.saveBtnTxt}>Add Item</Text></Pressable>
            </View>
          )}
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
  headerRight: { padding: 4 },
  scroll: { padding: 16, paddingBottom: 120 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  inputCol: { flex: 1 },
  label: { fontSize: 12, fontWeight: '500', color: '#6b7280', marginBottom: 4 },
  labelBold: { fontSize: 14, fontWeight: '500', color: '#111827' },
  input: { height: 40, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, paddingHorizontal: 12, fontSize: 14, color: '#111827' },
  readOnly: { backgroundColor: '#f9fafb', color: '#6b7280' },
  partyBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 16 },
  partyInfo: { flex: 1 },
  partyName: { fontSize: 14, fontWeight: '600', color: '#111827' },
  partyBal: { fontSize: 12, marginTop: 2, fontWeight: '500' },
  partyPlaceholder: { fontSize: 14, color: '#9ca3af' },
  linesHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  linesTitle: { fontSize: 10, fontWeight: '700', color: '#6b7280', letterSpacing: 1 },
  badge: { backgroundColor: '#f3f4f6', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  badgeTxt: { fontSize: 10, fontWeight: '500', color: '#4b5563' },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#a7f3d0', borderStyle: 'dashed', backgroundColor: '#ffffff', marginBottom: 12 },
  addBtnTxt: { fontSize: 14, fontWeight: '600', color: '#059669' },
  lineItem: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 10 },
  lineTop: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  lineInfo: { flex: 1 },
  lineName: { fontSize: 14, fontWeight: '600', color: '#111827' },
  lineRate: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  delBtn: { padding: 4 },
  lineBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 28, height: 28, borderRadius: 6, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff' },
  qtyTxt: { fontSize: 14, fontWeight: '600', width: 24, textAlign: 'center' },
  unitTxt: { fontSize: 12, color: '#6b7280' },
  lineTotal: { fontSize: 14, fontWeight: '700', color: '#111827' },
  subtotalBox: { backgroundColor: '#ecfdf5', borderWidth: 1, borderColor: '#d1fae5', borderRadius: 12, padding: 12, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  subtotalTxt: { fontSize: 14, fontWeight: '600', color: '#047857' },
  subtotalVal: { fontSize: 14, fontWeight: '700', color: '#065f46' },
  card: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 12 },
  inputGroup: { marginBottom: 12 },
  discountRow: { flexDirection: 'row', gap: 8 },
  discountToggle: { flexDirection: 'row', borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden' },
  toggleBtn: { paddingHorizontal: 12, justifyContent: 'center', backgroundColor: '#f9fafb' },
  toggleBtnActive: { backgroundColor: '#059669' },
  toggleTxt: { fontSize: 12, fontWeight: '600', color: '#4b5563' },
  toggleTxtActive: { color: '#ffffff' },
  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  bdLabel: { fontSize: 12, color: '#6b7280' },
  bdVal: { fontSize: 12, fontWeight: '500', color: '#111827' },
  divider: { height: 1, backgroundColor: '#e5e7eb', marginVertical: 8 },
  gtLabel: { fontSize: 14, fontWeight: '600', color: '#065f46' },
  gtVal: { fontSize: 18, fontWeight: '700', color: '#047857' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  pmRow: { flexDirection: 'row', gap: 8 },
  pmBtn: { flex: 1, height: 36, borderRadius: 8, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  pmBtnActive: { backgroundColor: '#059669' },
  pmTxt: { fontSize: 12, fontWeight: '500', color: '#4b5563' },
  pmTxtActive: { color: '#ffffff' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  saveBtn: { backgroundColor: '#059669', height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { backgroundColor: '#9ca3af', opacity: 0.7 },
  saveBtnTxt: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  modalScreen: { flex: 1, backgroundColor: '#f9fafb' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  modalTitle: { fontSize: 18, fontWeight: '600' },
  modalClose: { fontSize: 14, color: '#059669', fontWeight: '500' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#e5e7eb', borderRadius: 8, margin: 16, paddingHorizontal: 12, height: 40 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14 },
  pickerItem: { backgroundColor: '#ffffff', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  pickerItemActive: { backgroundColor: '#ecfdf5', borderLeftWidth: 4, borderLeftColor: '#10b981' },
  pickerItemTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  pickerItemSub: { fontSize: 12, color: '#6b7280', marginTop: 4 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  addItemBar: { backgroundColor: '#ffffff', padding: 16, borderTopWidth: 1, borderTopColor: '#e5e7eb' },
});
