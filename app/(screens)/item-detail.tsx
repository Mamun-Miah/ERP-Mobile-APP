import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Edit, Package, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, TRANSACTION_TYPE_LABELS } from '../../lib/constants';

const MOCK_ITEM = {
  id: 'item-1',
  name: 'Mum Water 1L',
  shortCode: 'MW1',
  category: 'Beverages',
  unit: 'pcs',
  salePrice: 3000,
  purchasePrice: 2200,
  currentStock: 15, // Changed to 15 to trigger low stock alert visually
  openingStock: 200,
  lowStockAlert: true,
  lowStockThreshold: 20,
  description: 'Mum Drinking Water 1 Liter Bottle',
};

const MOCK_RECENT_TXNS = [
  { id: '1', type: 'sale', date: '04 Mar 2025', quantity: -10, rate: 3000 },
  { id: '2', type: 'purchase', date: '02 Mar 2025', quantity: 50, rate: 2200 },
  { id: '3', type: 'sale', date: '28 Feb 2025', quantity: -5, rate: 3000 },
];

export default function ItemDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const item = MOCK_ITEM;
  
  const stockValue = item.currentStock * item.purchasePrice;
  const isLowStock = item.lowStockAlert && item.currentStock <= item.lowStockThreshold;

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>{item.name}</Text>
        <Pressable onPress={() => router.push('/(screens)/add-item')} style={s.headerBtn}>
          <Edit size={20} color="#6b7280" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.itemHeader}>
          <View style={s.iconBox}><Text style={s.iconTxt}>{item.shortCode.slice(0, 2)}</Text></View>
          <Text style={s.itemName}>{item.name}</Text>
          <Text style={s.itemCode}>Code: {item.shortCode}</Text>
          {item.category && <View style={s.badge}><Text style={s.badgeTxt}>{item.category}</Text></View>}
        </View>

        <View style={s.priceGrid}>
          <View style={[s.priceCard, { backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' }]}>
            <View style={s.pcHeader}><TrendingUp size={14} color="#059669" /><Text style={s.pcLabel}>SALE PRICE</Text></View>
            <Text style={s.pcValSale}>{formatAmount(item.salePrice)}</Text>
          </View>
          <View style={[s.priceCard, { backgroundColor: '#fff7ed', borderColor: '#fed7aa' }]}>
            <View style={s.pcHeader}><TrendingDown size={14} color="#ea580c" /><Text style={[s.pcLabel, { color: '#ea580c' }]}>PURCHASE PRICE</Text></View>
            <Text style={s.pcValPur}>{formatAmount(item.purchasePrice)}</Text>
          </View>
        </View>

        <View style={[s.stockCard, isLowStock && s.stockCardLow]}>
          <View style={s.stockHeaderRow}>
            <View style={s.shLeft}><Package size={18} color={isLowStock ? '#ef4444' : '#111827'} /><Text style={s.shTitle}>Stock Info</Text></View>
            {isLowStock && <View style={s.alertBadge}><AlertTriangle size={10} color="#dc2626" /><Text style={s.alertTxt}>Low Stock</Text></View>}
          </View>
          <View style={s.stockGrid}>
            <View style={s.sgCol}>
              <Text style={s.sgLabel}>Current</Text>
              <Text style={[s.sgVal, isLowStock && { color: '#dc2626' }]}>{item.currentStock}</Text>
              <Text style={s.sgUnit}>{item.unit}</Text>
            </View>
            <View style={s.sgCol}>
              <Text style={s.sgLabel}>Opening</Text>
              <Text style={s.sgVal}>{item.openingStock}</Text>
              <Text style={s.sgUnit}>{item.unit}</Text>
            </View>
            <View style={s.sgCol}>
              <Text style={s.sgLabel}>Value</Text>
              <Text style={s.sgVal}>{formatAmount(stockValue)}</Text>
              <Text style={s.sgUnit}>at cost</Text>
            </View>
          </View>
        </View>

        {item.description && (
          <View style={s.descCard}>
            <Text style={s.descLabel}>Description</Text>
            <Text style={s.descTxt}>{item.description}</Text>
          </View>
        )}

        <View style={s.recentWrap}>
          <Text style={s.recentTitle}>Recent Transactions</Text>
          <View style={s.recentCard}>
            {MOCK_RECENT_TXNS.map((txn, i) => (
              <View key={txn.id}>
                <View style={s.rtRow}>
                  <View>
                    <Text style={s.rtType}>{TRANSACTION_TYPE_LABELS[txn.type as keyof typeof TRANSACTION_TYPE_LABELS]}</Text>
                    <Text style={s.rtDate}>{txn.date}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[s.rtQty, { color: txn.quantity > 0 ? '#059669' : '#ef4444' }]}>{txn.quantity > 0 ? '+' : ''}{txn.quantity} {item.unit}</Text>
                    <Text style={s.rtRate}>@ {formatAmount(txn.rate)}</Text>
                  </View>
                </View>
                {i < MOCK_RECENT_TXNS.length - 1 && <View style={s.divider} />}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={s.footerBtnOut} onPress={() => router.push('/(screens)/add-purchase')}>
          <TrendingDown size={16} color="#374151" /><Text style={s.footerBtnTxtOut}>Restock</Text>
        </Pressable>
        <Pressable style={s.footerBtn} onPress={() => router.push('/(screens)/add-sale')}>
          <TrendingUp size={16} color="#ffffff" /><Text style={s.footerBtnTxt}>Sell</Text>
        </Pressable>
      </View>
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
  itemHeader: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 16, padding: 16, alignItems: 'center', marginBottom: 16 },
  iconBox: { width: 64, height: 64, borderRadius: 16, backgroundColor: '#e0f2fe', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  iconTxt: { fontSize: 24, fontWeight: '700', color: '#0369a1' },
  itemName: { fontSize: 18, fontWeight: '700', color: '#111827' },
  itemCode: { fontSize: 12, color: '#6b7280', marginTop: 4 },
  badge: { backgroundColor: '#f3f4f6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginTop: 8 },
  badgeTxt: { fontSize: 12, color: '#374151' },
  priceGrid: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  priceCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 12 },
  pcHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  pcLabel: { fontSize: 10, fontWeight: '600', color: '#059669' },
  pcValSale: { fontSize: 18, fontWeight: '700', color: '#047857' },
  pcValPur: { fontSize: 18, fontWeight: '700', color: '#c2410c' },
  stockCard: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 16, marginBottom: 16 },
  stockCardLow: { backgroundColor: '#fef2f2', borderColor: '#fecaca' },
  stockHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  shLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  shTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  alertBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#fee2e2', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  alertTxt: { fontSize: 10, color: '#dc2626', fontWeight: '500' },
  stockGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  sgCol: { flex: 1, alignItems: 'center' },
  sgLabel: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  sgVal: { fontSize: 18, fontWeight: '700', color: '#111827' },
  sgUnit: { fontSize: 10, color: '#9ca3af' },
  descCard: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 16 },
  descLabel: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  descTxt: { fontSize: 14, color: '#111827', lineHeight: 20 },
  recentWrap: { marginBottom: 16 },
  recentTitle: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 8 },
  recentCard: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, overflow: 'hidden' },
  rtRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12 },
  rtType: { fontSize: 14, fontWeight: '500', color: '#111827' },
  rtDate: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  rtQty: { fontSize: 14, fontWeight: '600' },
  rtRate: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#f3f4f6' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#f3f4f6', flexDirection: 'row', padding: 12, gap: 12 },
  footerBtnOut: { flex: 1, height: 44, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxtOut: { fontSize: 14, fontWeight: '600', color: '#374151' },
  footerBtn: { flex: 1, height: 44, borderRadius: 12, backgroundColor: '#059669', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxt: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
});
