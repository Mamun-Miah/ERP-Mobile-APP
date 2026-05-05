import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Modal, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowUpDown, RotateCcw, Clock, Trash2, ChevronDown, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface CurrencyInfo {
  code: string;
  name: string;
  flag: string;
  symbol: string;
}

const CURRENCIES: CurrencyInfo[] = [
  { code: 'BDT', name: 'Bangladeshi Taka', flag: '🇧🇩', symbol: '৳' },
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', symbol: '$' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', symbol: '₹' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧', symbol: '£' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', symbol: '€' },
  { code: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', symbol: '﷼' },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾', symbol: 'RM' },
];

const RATES_TO_USD: Record<string, number> = {
  BDT: 110.5, USD: 1, INR: 83.2, GBP: 0.79, EUR: 0.92, SAR: 3.75, MYR: 4.47,
};

interface ConversionRecord {
  id: string;
  from: string;
  to: string;
  fromAmount: number;
  toAmount: number;
  timestamp: Date;
}

export default function CurrencyConverterScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [fromCurrency, setFromCurrency] = useState('BDT');
  const [toCurrency, setToCurrency] = useState('USD');
  const [amount, setAmount] = useState('1000');
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [history, setHistory] = useState<ConversionRecord[]>([]);

  const convert = useCallback((from: string, to: string, amt: number): number => {
    if (from === to) return amt;
    const inUsd = amt / (RATES_TO_USD[from] ?? 1);
    return inUsd * (RATES_TO_USD[to] ?? 1);
  }, []);

  const convertedAmount = useMemo(() => {
    const numAmount = parseFloat(amount) || 0;
    return convert(fromCurrency, toCurrency, numAmount);
  }, [amount, fromCurrency, toCurrency, convert]);

  const rate = useMemo(() => convert(fromCurrency, toCurrency, 1), [fromCurrency, toCurrency, convert]);

  const getCurrency = useCallback((code: string) => CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0], []);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const handleSaveConversion = () => {
    const numAmount = parseFloat(amount) || 0;
    if (numAmount <= 0) return;
    const record: ConversionRecord = {
      id: Date.now().toString(),
      from: fromCurrency,
      to: toCurrency,
      fromAmount: numAmount,
      toAmount: convertedAmount,
      timestamp: new Date(),
    };
    setHistory((prev) => [record, ...prev].slice(0, 10));
    Alert.alert('Success', 'Conversion saved to history');
  };

  const handleClearHistory = () => setHistory([]);

  const formatAmount = (val: number, currencyCode: string) => {
    const curr = getCurrency(currencyCode);
    return `${curr.symbol}${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatTime = (date: Date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const renderPickerModal = (visible: boolean, onClose: () => void, isFrom: boolean) => (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.modalOverlay}>
        <View style={[s.modalContent, { paddingBottom: Math.max(insets.bottom, 24) }]}>
          <View style={s.mHeader}>
            <Text style={s.mTitle}>Select Currency</Text>
            <Pressable onPress={onClose} style={s.closeBtn}><X size={20} color="#6b7280" /></Pressable>
          </View>
          <ScrollView contentContainerStyle={s.mScroll}>
            {CURRENCIES.map((c) => {
              const active = isFrom ? fromCurrency === c.code : toCurrency === c.code;
              return (
                <Pressable
                  key={c.code}
                  style={[s.mItem, active && s.mItemActive]}
                  onPress={() => {
                    if (isFrom) setFromCurrency(c.code);
                    else setToCurrency(c.code);
                    onClose();
                  }}
                >
                  <Text style={s.mFlag}>{c.flag}</Text>
                  <Text style={[s.mCode, active && s.mCodeActive]}>{c.code}</Text>
                  <Text style={s.mName}>{c.name}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Currency Converter</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.card}>
          <View style={s.p4}>
            <Text style={s.lbl}>From</Text>
            <Pressable style={s.selectBox} onPress={() => setShowFromPicker(true)}>
              <Text style={s.selectFlag}>{getCurrency(fromCurrency).flag}</Text>
              <View style={s.selectInfo}>
                <Text style={s.selectCode}>{fromCurrency}</Text>
                <Text style={s.selectName}>{getCurrency(fromCurrency).name}</Text>
              </View>
              <ChevronDown size={16} color="#9ca3af" />
            </Pressable>
            <TextInput
              style={s.inputBig}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#d1d5db"
            />
            <Text style={s.inputSub}>{getCurrency(fromCurrency).symbol}{(parseFloat(amount) || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
          </View>

          <View style={s.swapRow}>
            <View style={s.swapLine} />
            <Pressable style={s.swapBtn} onPress={handleSwap}><ArrowUpDown size={20} color="#ffffff" /></Pressable>
          </View>

          <View style={s.p4}>
            <Text style={s.lbl}>To</Text>
            <Pressable style={s.selectBox} onPress={() => setShowToPicker(true)}>
              <Text style={s.selectFlag}>{getCurrency(toCurrency).flag}</Text>
              <View style={s.selectInfo}>
                <Text style={s.selectCode}>{toCurrency}</Text>
                <Text style={s.selectName}>{getCurrency(toCurrency).name}</Text>
              </View>
              <ChevronDown size={16} color="#9ca3af" />
            </Pressable>
            
            <View style={s.resBox}>
              <Text style={s.resRate}>{formatAmount(1, fromCurrency)} = {formatAmount(rate, toCurrency)}</Text>
              <Text style={s.resBig}>{formatAmount(convertedAmount, toCurrency)}</Text>
            </View>
          </View>
        </View>

        <Pressable style={s.saveBtn} onPress={handleSaveConversion}>
          <RotateCcw size={16} color="#ffffff" style={{ marginRight: 8 }} />
          <Text style={s.saveTxt}>Save Conversion</Text>
        </Pressable>

        <View style={s.ratesCard}>
          <Text style={s.ratesTitle}>Exchange Rates</Text>
          {CURRENCIES.filter((c) => c.code !== fromCurrency).map((c) => (
            <View key={c.code} style={s.rateRow}>
              <View style={s.rateLeft}>
                <Text style={s.rateFlag}>{c.flag}</Text>
                <Text style={s.rateCode}>{c.code}</Text>
              </View>
              <Text style={s.rateVal}>{c.symbol}{convert(fromCurrency, c.code, 1).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</Text>
            </View>
          ))}
          <Text style={s.rateNote}>* Rates are for reference only. Updated: {new Date().toLocaleDateString()}</Text>
        </View>

        {history.length > 0 && (
          <View style={s.histCard}>
            <View style={s.histHead}>
              <View style={s.histHeadLeft}>
                <Clock size={16} color="#9ca3af" />
                <Text style={s.histTitle}>Recent Conversions</Text>
              </View>
              <Pressable onPress={handleClearHistory} style={s.histClear}>
                <Trash2 size={12} color="#ef4444" />
                <Text style={s.histClearTxt}>Clear</Text>
              </Pressable>
            </View>
            <View style={s.histList}>
              {history.map((record) => (
                <View key={record.id} style={s.histItem}>
                  <View style={s.histRow1}>
                    <Text style={s.histAmt1}>{formatAmount(record.fromAmount, record.from)}</Text>
                    <Text style={s.histAmt2}>{formatAmount(record.toAmount, record.to)}</Text>
                  </View>
                  <View style={s.histRow2}>
                    <Text style={s.histSub}>{getCurrency(record.from).flag} {record.from} → {getCurrency(record.to).flag} {record.to}</Text>
                    <Text style={s.histSub}>{formatTime(record.timestamp)}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {renderPickerModal(showFromPicker, () => setShowFromPicker(false), true)}
      {renderPickerModal(showToPicker, () => setShowToPicker(false), false)}
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 40 },
  card: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden' },
  p4: { padding: 16 },
  lbl: { fontSize: 12, fontWeight: '500', color: '#6b7280', marginBottom: 8 },
  selectBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, gap: 12 },
  selectFlag: { fontSize: 24 },
  selectInfo: { flex: 1 },
  selectCode: { fontSize: 14, fontWeight: '600', color: '#111827' },
  selectName: { fontSize: 10, color: '#6b7280' },
  inputBig: { fontSize: 32, fontWeight: '700', color: '#111827', marginTop: 12, padding: 0 },
  inputSub: { fontSize: 12, color: '#9ca3af', marginTop: 4 },
  swapRow: { position: 'relative', alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  swapLine: { position: 'absolute', left: 0, right: 0, top: '50%', height: 1, backgroundColor: '#f3f4f6' },
  swapBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center', zIndex: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  resBox: { marginTop: 12, backgroundColor: '#ecfdf5', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#d1fae5' },
  resRate: { fontSize: 12, fontWeight: '500', color: '#059669', marginBottom: 4 },
  resBig: { fontSize: 24, fontWeight: '700', color: '#047857' },
  saveBtn: { flexDirection: 'row', height: 48, backgroundColor: '#059669', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  saveTxt: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
  ratesCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16, marginTop: 16 },
  ratesTitle: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 12 },
  rateRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  rateLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rateFlag: { fontSize: 16 },
  rateCode: { fontSize: 14, fontWeight: '500', color: '#374151' },
  rateVal: { fontSize: 14, fontWeight: '600', color: '#111827' },
  rateNote: { fontSize: 10, color: '#9ca3af', marginTop: 12 },
  histCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', marginTop: 16, overflow: 'hidden' },
  histHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  histHeadLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  histTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  histClear: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  histClearTxt: { fontSize: 12, color: '#ef4444' },
  histList: {},
  histItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  histRow1: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  histAmt1: { fontSize: 14, fontWeight: '600', color: '#111827' },
  histAmt2: { fontSize: 14, fontWeight: '700', color: '#059669' },
  histRow2: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  histSub: { fontSize: 10, color: '#9ca3af' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '80%' },
  mHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  mTitle: { fontSize: 18, fontWeight: '600', color: '#111827' },
  closeBtn: { padding: 4 },
  mScroll: { padding: 16, gap: 8 },
  mItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, gap: 12 },
  mItemActive: { backgroundColor: '#ecfdf5' },
  mFlag: { fontSize: 24 },
  mCode: { fontSize: 14, fontWeight: '600', color: '#111827' },
  mCodeActive: { color: '#059669' },
  mName: { flex: 1, fontSize: 12, color: '#6b7280' },
});
