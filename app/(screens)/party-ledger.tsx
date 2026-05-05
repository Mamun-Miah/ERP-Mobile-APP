import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Download, Share2, FileSpreadsheet } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, TRANSACTION_TYPE_LABELS } from '../../lib/constants';

const MOCK_STATEMENT = [
  { date: '04 Mar', type: 'sale', description: 'Sale #INV-001', debit: 500000, credit: 0, balance: 500000 },
  { date: '04 Mar', type: 'payment_in', description: 'Payment received', debit: 0, credit: 300000, balance: 200000 },
  { date: '03 Mar', type: 'payment_in', description: 'Partial payment', debit: 0, credit: 150000, balance: 350000 },
  { date: '28 Feb', type: 'sale', description: 'Sale #INV-008', debit: 80000, credit: 0, balance: 500000 },
  { date: '25 Feb', type: 'payment_in', description: 'Cash received', debit: 0, credit: 200000, balance: 420000 },
  { date: '20 Feb', type: 'sale_return', description: 'Return #SR-001', debit: 0, credit: 50000, balance: 620000 },
];

type DateRange = 'this_month' | 'last_month' | 'custom';

export default function PartyLedgerScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [dateRange, setDateRange] = useState<DateRange>('this_month');

  const totalSales = MOCK_STATEMENT.filter((s) => s.type === 'sale').reduce((sum, s) => sum + s.debit, 0);
  const totalPayments = MOCK_STATEMENT.filter((s) => s.type === 'payment_in').reduce((sum, s) => sum + s.credit, 0);
  const settled = Math.min(totalSales, totalPayments);

  const ranges: { key: DateRange; label: string }[] = [
    { key: 'this_month', label: 'This Month' },
    { key: 'last_month', label: 'Last Month' },
    { key: 'custom', label: 'Custom' },
  ];

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Party Statement</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.rangeWrap}>
          {ranges.map((r) => (
            <Pressable
              key={r.key}
              onPress={() => setDateRange(r.key)}
              style={[s.rangeBtn, dateRange === r.key ? s.rangeBtnActive : s.rangeBtnInactive]}
            >
              <Text style={[s.rangeTxt, dateRange === r.key ? s.rangeTxtActive : s.rangeTxtInactive]}>
                {r.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={s.summaryGrid}>
          <View style={[s.sumCard, { backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' }]}>
            <Text style={[s.sumLbl, { color: '#059669' }]}>SETTLED</Text>
            <Text style={[s.sumVal, { color: '#047857' }]}>{formatAmount(settled)}</Text>
          </View>
          <View style={[s.sumCard, { backgroundColor: '#eff6ff', borderColor: '#bfdbfe' }]}>
            <Text style={[s.sumLbl, { color: '#2563eb' }]}>TOTAL SALES</Text>
            <Text style={[s.sumVal, { color: '#1d4ed8' }]}>{formatAmount(totalSales)}</Text>
          </View>
          <View style={[s.sumCard, { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' }]}>
            <Text style={[s.sumLbl, { color: '#16a34a' }]}>MONEY IN</Text>
            <Text style={[s.sumVal, { color: '#15803d' }]}>{formatAmount(totalPayments)}</Text>
          </View>
        </View>

        <View style={s.card}>
          <View style={s.thRow}>
            <Text style={[s.thTxt, { flex: 2 }]}>DETAILS</Text>
            <Text style={[s.thTxt, { flex: 1, textAlign: 'right' }]}>DEBIT</Text>
            <Text style={[s.thTxt, { flex: 1.5, textAlign: 'right' }]}>BALANCE</Text>
          </View>
          {MOCK_STATEMENT.map((entry, i) => (
            <View key={i}>
              <View style={s.trRow}>
                <View style={{ flex: 2 }}>
                  <Text style={s.trDesc}>{entry.description}</Text>
                  <Text style={s.trDate}>{entry.date} • <Text style={{ textTransform: 'capitalize' }}>{TRANSACTION_TYPE_LABELS[entry.type as keyof typeof TRANSACTION_TYPE_LABELS]}</Text></Text>
                </View>
                <View style={{ flex: 1, alignItems: 'flex-end' }}>
                  {entry.debit > 0 ? (
                    <Text style={s.trDebit}>{formatAmount(entry.debit)}</Text>
                  ) : entry.credit > 0 ? (
                    <Text style={s.trCredit}>-{formatAmount(entry.credit)}</Text>
                  ) : (
                    <Text style={s.trEmpty}>-</Text>
                  )}
                </View>
                <View style={{ flex: 1.5, alignItems: 'flex-end' }}>
                  <Text style={s.trBal}>{formatAmount(entry.balance)}</Text>
                </View>
              </View>
              {i < MOCK_STATEMENT.length - 1 && <View style={s.divider} />}
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={s.footerBtnOut}><Download size={16} color="#374151" /><Text style={s.footerBtnTxtOut}>PDF</Text></Pressable>
        <Pressable style={s.footerBtnOut}><FileSpreadsheet size={16} color="#374151" /><Text style={s.footerBtnTxtOut}>Excel</Text></Pressable>
        <Pressable style={s.footerBtn}><Share2 size={16} color="#ffffff" /><Text style={s.footerBtnTxt}>Share</Text></Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 100 },
  rangeWrap: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  rangeBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  rangeBtnActive: { backgroundColor: '#059669' },
  rangeBtnInactive: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb' },
  rangeTxt: { fontSize: 12, fontWeight: '500' },
  rangeTxtActive: { color: '#ffffff' },
  rangeTxtInactive: { color: '#4b5563' },
  summaryGrid: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  sumCard: { flex: 1, padding: 12, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  sumLbl: { fontSize: 10, fontWeight: '600', marginBottom: 4 },
  sumVal: { fontSize: 14, fontWeight: '700' },
  card: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, overflow: 'hidden', marginBottom: 16 },
  thRow: { flexDirection: 'row', backgroundColor: '#f9fafb', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 8 },
  thTxt: { fontSize: 10, fontWeight: '600', color: '#6b7280' },
  trRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  trDesc: { fontSize: 12, fontWeight: '500', color: '#111827' },
  trDate: { fontSize: 10, color: '#6b7280', marginTop: 2 },
  trDebit: { fontSize: 12, fontWeight: '500', color: '#059669' },
  trCredit: { fontSize: 12, fontWeight: '500', color: '#ef4444' },
  trEmpty: { fontSize: 12, color: '#9ca3af' },
  trBal: { fontSize: 12, fontWeight: '600', color: '#111827' },
  divider: { height: 1, backgroundColor: '#f3f4f6' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#f3f4f6', flexDirection: 'row', padding: 12, gap: 12 },
  footerBtnOut: { flex: 1, height: 40, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxtOut: { fontSize: 12, fontWeight: '500', color: '#374151' },
  footerBtn: { flex: 1, height: 40, borderRadius: 12, backgroundColor: '#059669', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footerBtnTxt: { fontSize: 12, fontWeight: '500', color: '#ffffff' },
});
