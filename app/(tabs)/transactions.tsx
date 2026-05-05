import React, { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Animated, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Plus, ArrowDownLeft, ArrowUpRight, ShoppingCart, ShoppingBag, Receipt, Wallet, CircleDollarSign, Calendar, RefreshCw } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, TRANSACTION_TYPE_LABELS, CURRENCY_SYMBOL } from '../../lib/constants';
import type { Transaction, TransactionType } from '../../lib/types';
import { TransactionTypeSheet } from '../../components/transactions/TransactionTypeSheet';
import { Colors, Typography } from '../../lib/theme';

// Mock Data
const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'txn-001', businessId: 'biz-1', type: 'sale', number: 'INV-001', date: '2025-03-04', partyId: 'p-1', partyName: 'Rahim Store', subtotal: 500000, discountAmount: 0, taxAmount: 0, additionalCharges: 0, totalAmount: 500000, paidAmount: 300000, balanceDue: 200000, paymentMode: 'cash', notes: '', status: 'pending', lines: [], createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: 'txn-002', businessId: 'biz-1', type: 'purchase', number: 'PUR-001', date: '2025-03-04', partyId: 'p-2', partyName: 'ABC Suppliers', subtotal: 750000, discountAmount: 50000, taxAmount: 0, additionalCharges: 0, totalAmount: 700000, paidAmount: 700000, balanceDue: 0, paymentMode: 'bank', notes: '', status: 'completed', lines: [], createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: 'txn-003', businessId: 'biz-1', type: 'payment_in', date: '2025-03-03', partyId: 'p-1', partyName: 'Rahim Store', subtotal: 150000, discountAmount: 0, taxAmount: 0, additionalCharges: 0, totalAmount: 150000, paidAmount: 150000, balanceDue: 0, paymentMode: 'cash', notes: 'Partial payment', status: 'completed', lines: [], createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
  { id: 'txn-005', businessId: 'biz-1', type: 'expense', date: '2025-03-03', partyName: 'Rent Payment', subtotal: 100000, discountAmount: 0, taxAmount: 0, additionalCharges: 0, totalAmount: 100000, paidAmount: 100000, balanceDue: 0, paymentMode: 'bank', notes: 'March rent', status: 'completed', lines: [], createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
];

const TXN_ICON_CONFIG: Record<TransactionType, { icon: React.ElementType; color: string; bgColor: string }> = {
  sale: { icon: ShoppingCart, color: Colors.mint, bgColor: 'rgba(47, 143, 110, 0.1)' },
  purchase: { icon: ShoppingBag, color: Colors.rose, bgColor: 'rgba(196, 84, 58, 0.1)' },
  sale_return: { icon: ArrowDownLeft, color: Colors.amber, bgColor: 'rgba(232, 163, 61, 0.1)' },
  purchase_return: { icon: ArrowUpRight, color: Colors.amber, bgColor: 'rgba(232, 163, 61, 0.1)' },
  payment_in: { icon: ArrowDownLeft, color: Colors.mint, bgColor: 'rgba(47, 143, 110, 0.1)' },
  payment_out: { icon: ArrowUpRight, color: Colors.rose, bgColor: 'rgba(196, 84, 58, 0.1)' },
  expense: { icon: Wallet, color: Colors.rose, bgColor: 'rgba(196, 84, 58, 0.1)' },
  other_income: { icon: CircleDollarSign, color: Colors.mint, bgColor: 'rgba(47, 143, 110, 0.1)' },
};

const TXN_BORDER_COLORS: Record<TransactionType, string> = {
  sale: Colors.mint, purchase: Colors.rose, sale_return: Colors.amber, purchase_return: Colors.amber,
  payment_in: Colors.mint, payment_out: Colors.rose, expense: Colors.rose, other_income: Colors.mint,
};

const MONEY_IN_TYPES: TransactionType[] = ['sale', 'sale_return', 'payment_in', 'other_income'];
const MONEY_OUT_TYPES: TransactionType[] = ['purchase', 'purchase_return', 'payment_out', 'expense'];

type FilterType = 'all' | TransactionType;
const FILTER_CHIPS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'sale', label: 'Sale' }, { key: 'purchase', label: 'Purchase' },
  { key: 'payment_in', label: 'Payment In' }, { key: 'payment_out', label: 'Payment Out' }, { key: 'expense', label: 'Expense' }
];

function getRelativeTime(dateStr: string): string {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  const d = new Date(dateStr);
  return `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`;
}

export default function TransactionsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [activeDateRange, setActiveDateRange] = useState('month');
  const [showAddMenu, setShowAddMenu] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const filteredTransactions = useMemo(() => {
    return MOCK_TRANSACTIONS.filter((txn) => {
      const matchesFilter = activeFilter === 'all' || txn.type === activeFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || (txn.partyName?.toLowerCase().includes(q)) || (txn.number?.toLowerCase().includes(q));
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const { totalSales, totalPurchases, netAmount } = useMemo(() => {
    let sales = 0; let purchases = 0;
    MOCK_TRANSACTIONS.forEach((txn) => {
      if (MONEY_IN_TYPES.includes(txn.type)) sales += txn.totalAmount;
      if (MONEY_OUT_TYPES.includes(txn.type)) purchases += txn.totalAmount;
    });
    return { totalSales: sales, totalPurchases: purchases, netAmount: sales - purchases };
  }, []);

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Text style={s.headerTitle}>Transactions</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Summary Card */}
        <Animated.View style={[s.summaryCard, { opacity: fadeAnim }]}>
          <View style={s.summaryBlob1} />
          <View style={s.summaryBlob2} />
          <Text style={s.summaryMonth}>This Month</Text>
          <View style={s.summaryRow}>
            <View style={s.summaryCol}>
              <Text style={s.summaryColLabel}>Total Sales</Text>
              <Text style={s.summaryColVal}>{formatAmount(totalSales)}</Text>
            </View>
            <View style={s.summaryCol}>
              <Text style={s.summaryColLabel}>Total Purchases</Text>
              <Text style={s.summaryColVal}>{formatAmount(totalPurchases)}</Text>
            </View>
            <View style={s.summaryCol}>
              <Text style={s.summaryColLabel}>Net</Text>
              <Text style={[s.summaryColVal, { color: netAmount >= 0 ? Colors.cream : Colors.amber }]}>
                {netAmount >= 0 ? '+' : ''}{formatAmount(Math.abs(netAmount))}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Date Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
          {['today', 'week', 'month', 'custom'].map((range) => {
            const isActive = activeDateRange === range;
            const labels: any = { today: 'Today', week: 'This Week', month: 'This Month', custom: 'Custom' };
            return (
              <Pressable key={range} onPress={() => setActiveDateRange(range)} style={[s.chip, isActive && s.chipActive]}>
                <Calendar size={12} color={isActive ? Colors.cream : Colors.inkMuted} />
                <Text style={[s.chipTxt, isActive && s.chipTxtActive]}>{labels[range]}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Search Input */}
        <View style={s.searchBox}>
          <Search size={18} color="#9ca3af" style={s.searchIcon} />
          <TextInput
            style={s.searchInput}
            placeholder="Search transactions..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Type Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeFilter === chip.key;
            return (
              <Pressable key={chip.key} onPress={() => setActiveFilter(chip.key)} style={[s.typeChip, isActive && s.typeChipActive]}>
                <Text style={[s.typeChipTxt, isActive && s.typeChipTxtActive]}>{chip.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={s.listHeader}>
          <Text style={s.listCount}>Total: <Text style={{ color: '#111827' }}>{filteredTransactions.length}</Text> transactions</Text>
        </View>

        {/* List */}
        {filteredTransactions.length === 0 ? (
          <View style={s.emptyState}>
            <View style={s.emptyIconBox}><Receipt size={40} color="#9ca3af" /></View>
            <Text style={s.emptyTitle}>Add your First Transaction</Text>
            <Text style={s.emptyDesc}>Start recording your sales, purchases, and payments to keep track of your business.</Text>
          </View>
        ) : (
          <View style={s.list}>
            {filteredTransactions.map((txn, index) => {
              const conf = TXN_ICON_CONFIG[txn.type];
              const IconComp = conf.icon;
              const isMoneyIn = MONEY_IN_TYPES.includes(txn.type);
              const isMoneyOut = MONEY_OUT_TYPES.includes(txn.type);
              const isReturn = txn.type === 'sale_return' || txn.type === 'purchase_return';
              const bColor = TXN_BORDER_COLORS[txn.type];

              return (
                <Pressable key={txn.id} style={[s.txnItem, { borderLeftColor: bColor }]}>
                  <View style={[s.txnIconBox, { backgroundColor: conf.bgColor }]}>
                    <IconComp size={20} color={conf.color} />
                  </View>
                  <View style={s.txnBody}>
                    <Text style={s.txnTitle} numberOfLines={1}>{txn.partyName || txn.notes || TRANSACTION_TYPE_LABELS[txn.type]}</Text>
                    <View style={s.txnMetaRow}>
                      <View style={[s.txnBadge, { backgroundColor: isMoneyIn ? '#ecfdf5' : isReturn ? '#fffbeb' : '#fef2f2' }]}>
                        <Text style={[s.txnBadgeTxt, { color: isMoneyIn ? '#059669' : isReturn ? '#d97706' : '#ef4444' }]}>{TRANSACTION_TYPE_LABELS[txn.type]}</Text>
                      </View>
                      {txn.number && <Text style={s.txnMetaTxt}>• {txn.number}</Text>}
                      <Text style={s.txnMetaTxt}>• {getRelativeTime(txn.createdAt)}</Text>
                    </View>
                  </View>
                  <View style={s.txnRight}>
                    <Text style={[s.txnAmount, { color: isMoneyIn ? Colors.mint : isMoneyOut ? Colors.rose : Colors.ink }]}>
                      {isMoneyIn ? '+' : isMoneyOut ? '-' : ''}{formatAmount(txn.totalAmount)}
                    </Text>
                    {txn.balanceDue > 0 && (
                      <View style={s.dueBadge}>
                        <Text style={s.dueTxt}>Due: {formatAmount(txn.balanceDue)}</Text>
                      </View>
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* FABs */}
      <View style={[s.fabContainer, { bottom: 24 }]}>
        <Pressable style={s.fabBtn} onPress={() => setShowAddMenu(true)}>
          <Plus size={24} color="#fff" />
        </Pressable>
      </View>

      <TransactionTypeSheet visible={showAddMenu} onClose={() => setShowAddMenu(false)} />
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: { paddingHorizontal: 16, paddingBottom: 12, backgroundColor: Colors.cream },
  headerTitle: { ...Typography.sectionHeader },
  scroll: { paddingBottom: 100 },
  summaryCard: { margin: 16, padding: 16, borderRadius: 16, backgroundColor: Colors.forest, overflow: 'hidden' },
  summaryBlob1: { position: 'absolute', top: -16, right: -16, width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.1)' },
  summaryBlob2: { position: 'absolute', bottom: -12, left: -12, width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.05)' },
  summaryMonth: { ...Typography.labelMini, color: 'rgba(250, 247, 240, 0.7)', marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryCol: { flex: 1 },
  summaryColLabel: { ...Typography.overline, fontSize: 8, color: 'rgba(250, 247, 240, 0.5)' },
  summaryColVal: { ...Typography.body, fontFamily: 'Inter_700Bold', color: Colors.cream, marginTop: 2 },
  hScroll: { paddingHorizontal: 16, gap: 8, marginBottom: 12 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: Colors.paper },
  chipActive: { backgroundColor: Colors.forest },
  chipTxt: { ...Typography.labelMini, color: Colors.inkMuted },
  chipTxtActive: { color: Colors.cream },
  searchBox: { marginHorizontal: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.paper, borderRadius: 12, height: 44, paddingHorizontal: 12 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, ...Typography.body },
  typeChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: Colors.paper },
  typeChipActive: { backgroundColor: Colors.forest },
  typeChipTxt: { ...Typography.labelMini, color: Colors.inkMuted },
  typeChipTxtActive: { color: Colors.cream },
  listHeader: { paddingHorizontal: 16, paddingVertical: 8, borderTopWidth: 1, borderTopColor: Colors.paper },
  listCount: { ...Typography.labelMini },
  list: { paddingHorizontal: 16 },
  txnItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.cream, borderRadius: 12, padding: 12, marginBottom: 10, borderLeftWidth: 4, shadowColor: Colors.ink, shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 1, borderWidth: 1, borderColor: Colors.paper },
  txnIconBox: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  txnBody: { flex: 1, marginHorizontal: 12 },
  txnTitle: { ...Typography.body, fontFamily: 'Inter_600SemiBold' },
  txnMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  txnBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  txnBadgeTxt: { ...Typography.overline, fontSize: 8, letterSpacing: 0.5 },
  txnMetaTxt: { ...Typography.labelMini, fontSize: 9 },
  txnRight: { alignItems: 'flex-end' },
  txnAmount: { ...Typography.body, fontFamily: 'Inter_700Bold' },
  dueBadge: { marginTop: 4, backgroundColor: 'rgba(196, 84, 58, 0.05)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(196, 84, 58, 0.1)' },
  dueTxt: { ...Typography.labelMini, fontSize: 9, color: Colors.rose },
  emptyState: { alignItems: 'center', marginTop: 40, paddingHorizontal: 32 },
  emptyIconBox: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.paper, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  emptyTitle: { ...Typography.sectionHeader, marginBottom: 8 },
  emptyDesc: { ...Typography.body, color: Colors.inkMuted, textAlign: 'center', lineHeight: 20 },
  fabContainer: { position: 'absolute', right: 16, alignItems: 'center', gap: 12 },
  fabBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.forest, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.forest, shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
});
