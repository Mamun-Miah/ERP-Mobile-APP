import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Alert, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Download, FileJson, Calendar, CheckCircle2, FileText, Users, Package } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const MOCK_TRANSACTIONS = [
  { date: '2025-03-04', type: 'Sale', party: 'Rahim Store', amount: 5000, status: 'Pending', invoiceNo: 'INV-001' },
  { date: '2025-03-04', type: 'Purchase', party: 'ABC Suppliers', amount: 7000, status: 'Completed', invoiceNo: 'PUR-001' },
];

const MOCK_PARTIES = [
  { name: 'Rahim Store', phone: '+880 1711-111111', type: 'Customer', balance: 2000, direction: 'To Receive' },
];

const MOCK_ITEMS = [
  { name: 'Mum Water 1L', category: 'Beverages', salePrice: 30, purchasePrice: 22, stock: 150, unit: 'pcs' },
];

const EXPORT_OPTIONS = [
  { id: 'transactions-csv', icon: FileText, iconBg: '#ecfdf5', iconColor: '#059669', title: 'Transactions CSV', description: 'Export all transactions with date, party, amount, and status', badge: `${MOCK_TRANSACTIONS.length} records` },
  { id: 'parties-csv', icon: Users, iconBg: '#f5f3ff', iconColor: '#7c3aed', title: 'Parties CSV', description: 'Export all parties with contact info and balance details', badge: `${MOCK_PARTIES.length} records` },
  { id: 'items-csv', icon: Package, iconBg: '#fffbeb', iconColor: '#d97706', title: 'Items CSV', description: 'Export all inventory items with prices and stock levels', badge: `${MOCK_ITEMS.length} records` },
  { id: 'full-backup', icon: FileJson, iconBg: '#f0f9ff', iconColor: '#0284c7', title: 'Full Backup (JSON)', description: 'Complete backup of all data including transactions, parties, and items' },
];

export default function ExportDataScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [exporting, setExporting] = useState<string | null>(null);

  const handleExport = (optionId: string) => {
    setExporting(optionId);
    setTimeout(() => {
      Alert.alert('Success', `${optionId} exported successfully to Downloads folder.`);
      setExporting(null);
    }, 1000);
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Export Data</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.card}>
          <View style={s.cHeader}>
            <Calendar size={16} color="#059669" />
            <Text style={s.cTitle}>Date Range (for Transactions)</Text>
          </View>
          <View style={s.dateRow}>
            <View style={s.dateInputWrap}>
              <Text style={s.dateLbl}>From</Text>
              <TextInput style={s.dateInput} placeholder="YYYY-MM-DD" value={dateFrom} onChangeText={setDateFrom} />
            </View>
            <View style={s.dateInputWrap}>
              <Text style={s.dateLbl}>To</Text>
              <TextInput style={s.dateInput} placeholder="YYYY-MM-DD" value={dateTo} onChangeText={setDateTo} />
            </View>
          </View>
          {(dateFrom || dateTo) ? (
            <Pressable onPress={() => { setDateFrom(''); setDateTo(''); }}>
              <Text style={s.clearTxt}>Clear date filter</Text>
            </Pressable>
          ) : null}
        </View>

        {EXPORT_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          return (
            <View key={opt.id} style={s.card}>
              <View style={s.optRow}>
                <View style={[s.optIconBox, { backgroundColor: opt.iconBg }]}><Icon size={20} color={opt.iconColor} /></View>
                <View style={s.optInfo}>
                  <View style={s.optTitleRow}>
                    <Text style={s.optTitle}>{opt.title}</Text>
                    {opt.badge && <View style={s.badge}><Text style={s.badgeTxt}>{opt.badge}</Text></View>}
                  </View>
                  <Text style={s.optDesc}>{opt.description}</Text>
                </View>
              </View>
              <Pressable
                style={[s.downBtn, exporting === opt.id && s.downBtnActive]}
                onPress={() => handleExport(opt.id)}
                disabled={exporting !== null}
              >
                {exporting === opt.id ? (
                  <View style={s.dBtnRow}>
                    <ActivityIndicator size="small" color="#059669" />
                    <Text style={s.dBtnTxt}>Exporting...</Text>
                  </View>
                ) : (
                  <View style={s.dBtnRow}>
                    <Download size={16} color="#059669" />
                    <Text style={s.dBtnTxt}>Download</Text>
                  </View>
                )}
              </Pressable>
            </View>
          );
        })}

        <View style={s.tipCard}>
          <View style={s.tipRow}>
            <CheckCircle2 size={16} color="#d97706" style={{ marginTop: 2 }} />
            <View style={s.tipInfo}>
              <Text style={s.tipTitle}>Export Tips</Text>
              <Text style={s.tipDesc}>CSV files can be opened in Excel or Google Sheets. Use the Full Backup to restore data on another device.</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 40 },
  card: { backgroundColor: '#ffffff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 16 },
  cHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  cTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  dateRow: { flexDirection: 'row', gap: 12 },
  dateInputWrap: { flex: 1 },
  dateLbl: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  dateInput: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, height: 40, paddingHorizontal: 12, fontSize: 14, color: '#111827' },
  clearTxt: { fontSize: 12, color: '#059669', marginTop: 8 },
  optRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 16 },
  optIconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  optInfo: { flex: 1 },
  optTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  optTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  badge: { backgroundColor: '#f3f4f6', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  badgeTxt: { fontSize: 10, color: '#4b5563' },
  optDesc: { fontSize: 12, color: '#6b7280', marginTop: 4 },
  downBtn: { height: 40, borderRadius: 8, borderWidth: 1, borderColor: '#a7f3d0', alignItems: 'center', justifyContent: 'center' },
  downBtnActive: { backgroundColor: '#f0fdf4' },
  dBtnRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dBtnTxt: { fontSize: 14, fontWeight: '600', color: '#059669' },
  tipCard: { backgroundColor: '#fffbeb', borderRadius: 16, borderWidth: 1, borderColor: '#fde68a', padding: 16 },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  tipInfo: { flex: 1 },
  tipTitle: { fontSize: 12, fontWeight: '600', color: '#92400e' },
  tipDesc: { fontSize: 11, color: '#b45309', marginTop: 2, lineHeight: 16 },
});
