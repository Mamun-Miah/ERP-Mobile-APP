import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Modal, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Printer, Share2, Edit, Trash2, MoreVertical, ShoppingCart, Check, FileText, Copy, XCircle, Phone } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, TRANSACTION_TYPE_LABELS } from '../../lib/constants';

const MOCK_TXN = {
  id: 'txn-001',
  type: 'sale' as const,
  number: 'INV-001',
  date: '2025-03-04',
  partyName: 'Rahim Store',
  partyPhone: '+880 1712-345678',
  status: 'pending',
  lines: [
    { id: 'l1', itemName: 'Mum Water 1L', quantity: 10, unit: 'pcs', rate: 3000, total: 30000 },
    { id: 'l2', itemName: 'Rice (5kg)', quantity: 5, unit: 'bag', rate: 45000, total: 225000 },
    { id: 'l3', itemName: 'Sugar (1kg)', quantity: 20, unit: 'kg', rate: 8000, total: 160000 },
  ],
  subtotal: 415000,
  discountAmount: 15000,
  taxAmount: 0,
  additionalCharges: 0,
  totalAmount: 400000,
  paidAmount: 200000,
  balanceDue: 200000,
  paymentMode: 'cash',
  notes: 'Monthly order',
};

export default function TransactionDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const txn = MOCK_TXN;
  
  const [showMenu, setShowMenu] = useState(false);

  const handleDelete = () => {
    setShowMenu(false);
    Alert.alert('Delete Transaction?', 'This action cannot be undone. This transaction will be permanently deleted.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => router.back() }
    ]);
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Transaction Detail</Text>
        <Pressable style={s.headerBtn} onPress={() => setShowMenu(true)}>
          <MoreVertical size={20} color="#6b7280" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.statusRow}>
          <View style={s.typeInfo}>
            <View style={s.typeIconBox}>
              <ShoppingCart size={20} color="#059669" />
            </View>
            <View>
              <Text style={s.typeTitle}>{TRANSACTION_TYPE_LABELS[txn.type]}</Text>
              <Text style={s.typeSub}>{txn.number}</Text>
            </View>
          </View>
          <View style={[s.badge, txn.status === 'completed' ? s.badgeSuccess : s.badgeWarning]}>
            {txn.status === 'completed' && <Check size={12} color="#047857" style={{ marginRight: 4 }} />}
            <Text style={[s.badgeTxt, txn.status === 'completed' ? s.badgeTxtSuccess : s.badgeTxtWarning]}>
              {txn.status === 'completed' ? 'Completed' : 'Pending'}
            </Text>
          </View>
        </View>

        <Text style={s.dateTxt}>
          {new Date(txn.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </Text>

        <Pressable style={s.partyCard} onPress={() => router.push('/(screens)/party-profile')}>
          <Text style={s.partyLabel}>Party</Text>
          <View style={s.partyRow}>
            <View>
              <Text style={s.partyName}>{txn.partyName}</Text>
              <Text style={s.partyPhone}>{txn.partyPhone}</Text>
            </View>
            <View style={s.partyActions}>
              <View style={s.phoneCircle}><Phone size={14} color="#059669" /></View>
              <ArrowLeft size={16} color="#9ca3af" style={{ transform: [{ rotate: '180deg' }] }} />
            </View>
          </View>
        </Pressable>

        <View style={s.card}>
          <View style={s.cardHeader}><Text style={s.cardHeaderTxt}>ITEMS</Text></View>
          {txn.lines.map((line, i) => (
            <View key={line.id}>
              <View style={s.itemRow}>
                <View>
                  <Text style={s.itemName}>{line.itemName}</Text>
                  <Text style={s.itemRate}>{line.quantity} {line.unit} × {formatAmount(line.rate)}</Text>
                </View>
                <Text style={s.itemTotal}>{formatAmount(line.total)}</Text>
              </View>
              {i < txn.lines.length - 1 && <View style={s.divider} />}
            </View>
          ))}
        </View>

        <View style={s.cardBody}>
          <View style={s.bdRow}><Text style={s.bdLabel}>Subtotal</Text><Text style={s.bdVal}>{formatAmount(txn.subtotal)}</Text></View>
          {txn.discountAmount > 0 && <View style={s.bdRow}><Text style={s.bdLabel}>Discount</Text><Text style={[s.bdVal, { color: '#059669' }]}>-{formatAmount(txn.discountAmount)}</Text></View>}
          {txn.taxAmount > 0 && <View style={s.bdRow}><Text style={s.bdLabel}>Tax</Text><Text style={s.bdVal}>{formatAmount(txn.taxAmount)}</Text></View>}
          {txn.additionalCharges > 0 && <View style={s.bdRow}><Text style={s.bdLabel}>Additional Charges</Text><Text style={s.bdVal}>{formatAmount(txn.additionalCharges)}</Text></View>}
          <View style={s.divider} />
          <View style={s.gtRow}>
            <Text style={s.gtLabel}>Total Amount</Text>
            <Text style={s.gtVal}>{formatAmount(txn.totalAmount)}</Text>
          </View>
        </View>

        <View style={s.cardBody}>
          <View style={s.bdRow}><Text style={s.bdLabel}>Paid Amount</Text><Text style={[s.bdVal, { color: '#059669', fontWeight: '500' }]}>{formatAmount(txn.paidAmount)}</Text></View>
          <View style={s.bdRow}><Text style={s.bdLabel}>Balance Due</Text><Text style={[s.bdVal, { color: '#ea580c', fontWeight: '600' }]}>{formatAmount(txn.balanceDue)}</Text></View>
          <View style={s.bdRow}><Text style={s.bdLabel}>Payment Mode</Text><Text style={[s.bdVal, { textTransform: 'capitalize' }]}>{txn.paymentMode?.replace('_', ' ')}</Text></View>
        </View>

        {txn.notes && (
          <View style={s.cardBody}>
            <Text style={s.notesLabel}>Notes</Text>
            <Text style={s.notesVal}>{txn.notes}</Text>
          </View>
        )}
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={s.footerBtnOut}><FileText size={16} color="#374151" /><Text style={s.footerBtnTxtOut}>Invoice</Text></Pressable>
        <Pressable style={s.footerBtnOut}><Printer size={16} color="#374151" /><Text style={s.footerBtnTxtOut}>Print</Text></Pressable>
        <Pressable style={s.footerBtn}><Share2 size={16} color="#ffffff" /><Text style={s.footerBtnTxt}>Share</Text></Pressable>
      </View>

      {/* Menu Modal */}
      <Modal visible={showMenu} transparent animationType="fade" onRequestClose={() => setShowMenu(false)}>
        <Pressable style={s.modalOverlay} onPress={() => setShowMenu(false)}>
          <View style={[s.menuWrap, { marginTop: insets.top + 40 }]}>
            <Pressable style={s.menuItem} onPress={() => setShowMenu(false)}><FileText size={16} color="#374151" /><Text style={s.menuTxt}>View Invoice</Text></Pressable>
            <Pressable style={s.menuItem} onPress={() => setShowMenu(false)}><Edit size={16} color="#374151" /><Text style={s.menuTxt}>Edit</Text></Pressable>
            <Pressable style={s.menuItem} onPress={() => setShowMenu(false)}><Copy size={16} color="#374151" /><Text style={s.menuTxt}>Duplicate</Text></Pressable>
            <Pressable style={s.menuItem} onPress={() => setShowMenu(false)}><Printer size={16} color="#374151" /><Text style={s.menuTxt}>Print</Text></Pressable>
            <Pressable style={s.menuItem} onPress={() => setShowMenu(false)}><Share2 size={16} color="#374151" /><Text style={s.menuTxt}>Share</Text></Pressable>
            <Pressable style={s.menuItem} onPress={() => setShowMenu(false)}><XCircle size={16} color="#ea580c" /><Text style={[s.menuTxt, { color: '#ea580c' }]}>Void</Text></Pressable>
            <Pressable style={s.menuItem} onPress={handleDelete}><Trash2 size={16} color="#dc2626" /><Text style={[s.menuTxt, { color: '#dc2626' }]}>Delete</Text></Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  headerBtn: { padding: 4 },
  scroll: { padding: 16, paddingBottom: 100 },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  typeInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  typeIconBox: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ecfdf5', alignItems: 'center', justifyContent: 'center' },
  typeTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  typeSub: { fontSize: 12, color: '#6b7280' },
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeSuccess: { backgroundColor: '#ecfdf5' },
  badgeWarning: { backgroundColor: '#fffbeb' },
  badgeTxt: { fontSize: 12, fontWeight: '500' },
  badgeTxtSuccess: { color: '#047857' },
  badgeTxtWarning: { color: '#b45309' },
  dateTxt: { fontSize: 12, color: '#6b7280', marginBottom: 16 },
  partyCard: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 16 },
  partyLabel: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  partyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  partyName: { fontSize: 14, fontWeight: '500', color: '#111827' },
  partyPhone: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  partyActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  phoneCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#ecfdf5', alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, overflow: 'hidden', marginBottom: 16 },
  cardHeader: { backgroundColor: '#f9fafb', paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  cardHeaderTxt: { fontSize: 12, fontWeight: '600', color: '#6b7280' },
  itemRow: { paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { fontSize: 14, fontWeight: '500', color: '#111827' },
  itemRate: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  itemTotal: { fontSize: 14, fontWeight: '600', color: '#111827' },
  divider: { height: 1, backgroundColor: '#e5e7eb' },
  cardBody: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 16 },
  bdRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  bdLabel: { fontSize: 14, color: '#6b7280' },
  bdVal: { fontSize: 14, color: '#111827' },
  gtRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  gtLabel: { fontSize: 14, fontWeight: '700', color: '#111827' },
  gtVal: { fontSize: 20, fontWeight: '700', color: '#047857' },
  notesLabel: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  notesVal: { fontSize: 14, color: '#111827' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#f3f4f6', flexDirection: 'row', padding: 12, gap: 12 },
  footerBtnOut: { flex: 1, height: 40, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxtOut: { fontSize: 14, fontWeight: '500', color: '#374151' },
  footerBtn: { flex: 1, height: 40, borderRadius: 12, backgroundColor: '#059669', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxt: { fontSize: 14, fontWeight: '500', color: '#ffffff' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.1)' },
  menuWrap: { backgroundColor: '#ffffff', borderRadius: 8, padding: 4, width: 200, alignSelf: 'flex-end', marginRight: 16, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 5 },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 },
  menuTxt: { fontSize: 14, color: '#374151' },
});
