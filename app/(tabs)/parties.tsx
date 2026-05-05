import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Animated, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Plus, Phone, Users, ArrowDownLeft, ArrowUpRight, MessageCircle, Bell, Clock, Minus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, CURRENCY_SYMBOL } from '../../lib/constants';
import type { Party } from '../../lib/types';
import { Colors, Typography } from '../../lib/theme';

const MOCK_PARTIES: Party[] = [
  { id: 'p-1', businessId: 'biz-1', name: 'Rahim Store', phone: '+8801712345678', type: 'customer', balanceDirection: 'to_receive', openingBalance: 200000, createdAt: '2025-01-01', updatedAt: '2025-03-01' },
  { id: 'p-2', businessId: 'biz-1', name: 'ABC Suppliers', phone: '+8801812345678', type: 'supplier', balanceDirection: 'to_give', openingBalance: 600000, createdAt: '2025-01-05', updatedAt: '2025-03-02' },
  { id: 'p-3', businessId: 'biz-1', name: 'Karim Traders', phone: '+8801912345678', type: 'customer', balanceDirection: 'to_receive', openingBalance: 350000, createdAt: '2025-01-10', updatedAt: '2025-02-28' },
  { id: 'p-4', businessId: 'biz-1', name: 'Naime Sheikh', phone: '+8801612345678', type: 'customer', balanceDirection: 'to_receive', openingBalance: 50000, createdAt: '2025-02-01', updatedAt: '2025-03-01' },
  { id: 'p-5', businessId: 'biz-1', name: 'Global Distributors', type: 'supplier', balanceDirection: 'to_give', openingBalance: 500000, createdAt: '2025-02-05', updatedAt: '2025-02-26' },
  { id: 'p-7', businessId: 'biz-1', name: 'Al-Amin General Store', phone: '+8801412345678', type: 'both', balanceDirection: 'to_receive', openingBalance: 80000, createdAt: '2025-02-15', updatedAt: '2025-03-01' },
];

type FilterType = 'all' | 'customer' | 'supplier' | 'to_receive' | 'to_give';
type SortType = 'name' | 'balance' | 'recent';

const TYPE_ACCENT_COLORS: Record<string, string> = {
  customer: Colors.mint,
  supplier: Colors.amber,
  both: Colors.forest,
};

export default function PartiesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('name');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const totalCustomers = MOCK_PARTIES.filter(p => p.type === 'customer' || p.type === 'both').length;
  const totalSuppliers = MOCK_PARTIES.filter(p => p.type === 'supplier' || p.type === 'both').length;
  const totalToReceive = MOCK_PARTIES.filter(p => p.balanceDirection === 'to_receive').reduce((s, p) => s + p.openingBalance, 0);
  const totalToGive = MOCK_PARTIES.filter(p => p.balanceDirection === 'to_give').reduce((s, p) => s + p.openingBalance, 0);
  const netBalance = totalToReceive - totalToGive;

  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const filtered = MOCK_PARTIES.filter((p) => {
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || (p.phone?.includes(searchQuery));
    const matchesFilter = activeFilter === 'all' ||
      (activeFilter === 'customer' && (p.type === 'customer' || p.type === 'both')) ||
      (activeFilter === 'supplier' && (p.type === 'supplier' || p.type === 'both')) ||
      (activeFilter === 'to_receive' && p.balanceDirection === 'to_receive') ||
      (activeFilter === 'to_give' && p.balanceDirection === 'to_give');
    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    if (sortBy === 'balance') return b.openingBalance - a.openingBalance;
    if (sortBy === 'recent') return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    return a.name.localeCompare(b.name);
  });

  const recentFiltered = filtered.filter(p => p.createdAt >= sevenDaysAgo);
  const olderFiltered = filtered.filter(p => p.createdAt < sevenDaysAgo);

  const renderSortBtn = (sortKey: SortType, label: string) => {
    const isActive = sortBy === sortKey;
    return (
      <Pressable key={sortKey} onPress={() => setSortBy(sortKey)} style={[s.sortBtn, isActive && s.sortBtnActive]}>
        <Text style={[s.sortTxt, isActive && s.sortTxtActive]}>{label}</Text>
      </Pressable>
    );
  };

  const renderFilterBtn = (key: FilterType, label: string) => {
    const isActive = activeFilter === key;
    return (
      <Pressable key={key} onPress={() => setActiveFilter(key)} style={[s.filterChip, isActive && s.filterChipActive]}>
        <Text style={[s.filterTxt, isActive && s.filterTxtActive]}>{label}</Text>
      </Pressable>
    );
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Text style={s.headerTitle}>Parties</Text>
        <View style={s.sortRow}>
          {renderSortBtn('name', 'A-Z')}
          {renderSortBtn('balance', 'Balance')}
          {renderSortBtn('recent', 'Recent')}
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Summary Card */}
        <Animated.View style={[s.summaryCard, { opacity: fadeAnim }]}>
          <View style={s.summaryBlob1} />
          <View style={s.summaryBlob2} />
          <Text style={s.summaryTitle}>Balance Summary</Text>
          <View style={s.summaryGrid}>
            <View style={s.summaryCol}>
              <View style={s.summaryColHeader}>
                <ArrowDownLeft size={12} color={Colors.mint} />
                <Text style={s.summaryColLabel}>To Receive</Text>
              </View>
              <Text style={s.summaryColVal}>{CURRENCY_SYMBOL} {(totalToReceive / 100).toLocaleString('en-BD')}</Text>
            </View>
            <View style={s.summaryCol}>
              <View style={s.summaryColHeader}>
                <ArrowUpRight size={12} color={Colors.amber} />
                <Text style={s.summaryColLabel}>To Give</Text>
              </View>
              <Text style={[s.summaryColVal, { color: Colors.amber }]}>{CURRENCY_SYMBOL} {(totalToGive / 100).toLocaleString('en-BD')}</Text>
            </View>
            <View style={s.summaryCol}>
              <View style={s.summaryColHeader}>
                <Minus size={12} color="rgba(255,255,255,0.6)" />
                <Text style={s.summaryColLabel}>Net</Text>
              </View>
              <Text style={[s.summaryColVal, { color: netBalance >= 0 ? Colors.mint : Colors.amber }]}>
                {netBalance >= 0 ? '+' : '-'}{CURRENCY_SYMBOL} {(Math.abs(netBalance) / 100).toLocaleString('en-BD')}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Counts */}
        <View style={s.countsRow}>
          <View style={s.countBox}>
            <View style={s.countHeader}><Users size={14} color="#059669" /><Text style={s.countLabel}>Customers</Text></View>
            <Text style={s.countVal}>{totalCustomers}</Text>
          </View>
          <View style={s.countBox}>
            <View style={s.countHeader}><Users size={14} color="#ea580c" /><Text style={s.countLabel}>Suppliers</Text></View>
            <Text style={s.countVal}>{totalSuppliers}</Text>
          </View>
        </View>

        {/* Search & Filters */}
        <View style={s.searchWrap}>
          <View style={[s.searchBox, isSearchFocused && s.searchBoxFocused]}>
            <Search size={18} color="#9ca3af" style={s.searchIcon} />
            <TextInput
              style={s.searchInput}
              placeholder="Search parties..."
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
          </View>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
          {renderFilterBtn('all', 'All')}
          {renderFilterBtn('customer', 'Customer')}
          {renderFilterBtn('supplier', 'Supplier')}
          {renderFilterBtn('to_receive', 'To Receive')}
          {renderFilterBtn('to_give', 'To Give')}
        </ScrollView>

        {/* List */}
        {filtered.length === 0 ? (
          <View style={s.emptyState}>
            <Users size={48} color="#9ca3af" style={s.emptyIcon} />
            <Text style={s.emptyTitle}>No Parties Found</Text>
            <Text style={s.emptyDesc}>Add your customers and suppliers to track balances.</Text>
          </View>
        ) : (
          <View style={s.list}>
            {recentFiltered.length > 0 && (
              <View style={s.sectionWrap}>
                <View style={s.sectionHeader}><Clock size={14} color="#059669" /><Text style={s.sectionTitle}>Recently Added</Text><View style={s.badge}><Text style={s.badgeTxt}>{recentFiltered.length}</Text></View></View>
                {recentFiltered.map(p => <PartyCard key={p.id} party={p} />)}
              </View>
            )}
            {olderFiltered.length > 0 && (
              <View style={s.sectionWrap}>
                <View style={s.sectionHeader}><Text style={s.sectionTitle}>All Parties</Text><View style={s.badge}><Text style={s.badgeTxt}>{olderFiltered.length}</Text></View></View>
                {olderFiltered.map(p => <PartyCard key={p.id} party={p} />)}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* FAB */}
      <View style={[s.fabContainer, { bottom: 24 }]}>
        <Pressable style={s.fabBtn}>
          <Plus size={24} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

function PartyCard({ party }: { party: Party }) {
  const initials = party.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const isToReceive = party.balanceDirection === 'to_receive';
  const hasBalance = party.openingBalance > 0;
  
  const bColor = TYPE_ACCENT_COLORS[party.type] || Colors.inkMuted;
  const avatarBg = party.type === 'customer' ? 'rgba(47, 143, 110, 0.1)' : party.type === 'supplier' ? 'rgba(232, 163, 61, 0.1)' : 'rgba(15, 61, 46, 0.1)';
  const avatarTxt = party.type === 'customer' ? Colors.mint : party.type === 'supplier' ? Colors.amber : Colors.forest;

  return (
    <View style={[s.card, { borderLeftColor: bColor }]}>
      <View style={s.cardTop}>
        <View style={[s.avatar, { backgroundColor: avatarBg }]}><Text style={[s.avatarTxt, { color: avatarTxt }]}>{initials}</Text></View>
        <View style={s.cardInfo}>
          <View style={s.cardTitleRow}>
            <Text style={s.cardName} numberOfLines={1}>{party.name}</Text>
            <View style={s.typeBadge}><Text style={s.typeBadgeTxt}>{party.type === 'both' ? 'Both' : party.type}</Text></View>
          </View>
          {party.phone && <Text style={s.cardPhone}>{party.phone}</Text>}
        </View>
        <View style={s.cardRight}>
          {hasBalance ? (
            <>
              <Text style={[s.cardAmount, { color: isToReceive ? Colors.mint : Colors.rose }]}>{formatAmount(party.openingBalance)}</Text>
              <Text style={s.cardDue}>{isToReceive ? 'Owes you' : 'You owe'}</Text>
            </>
          ) : (
            <View style={s.settledBadge}><Text style={s.settledTxt}>Settled</Text></View>
          )}
        </View>
      </View>
      
      {hasBalance && (
        <View style={s.cardActions}>
          <Pressable style={[s.actionBtn, { backgroundColor: 'rgba(47, 143, 110, 0.1)' }]}><Phone size={12} color={Colors.mint} /><Text style={[s.actionTxt, { color: Colors.mint }]}>Call</Text></Pressable>
          <Pressable style={[s.actionBtn, { backgroundColor: 'rgba(15, 61, 46, 0.1)' }]}><MessageCircle size={12} color={Colors.forest} /><Text style={[s.actionTxt, { color: Colors.forest }]}>WhatsApp</Text></Pressable>
          <Pressable style={[s.actionBtn, { backgroundColor: 'rgba(232, 163, 61, 0.1)' }]}><Bell size={12} color={Colors.amber} /><Text style={[s.actionTxt, { color: Colors.amber }]}>Remind</Text></Pressable>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: { paddingHorizontal: 16, paddingBottom: 12, backgroundColor: Colors.cream, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { ...Typography.sectionHeader },
  sortRow: { flexDirection: 'row', gap: 4 },
  sortBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  sortBtnActive: { backgroundColor: 'rgba(15, 61, 46, 0.1)' },
  sortTxt: { ...Typography.labelMini, fontSize: 10, color: Colors.inkMuted },
  sortTxtActive: { color: Colors.forest },
  scroll: { paddingBottom: 100 },
  summaryCard: { margin: 16, padding: 16, borderRadius: 16, backgroundColor: Colors.forest, overflow: 'hidden' },
  summaryBlob1: { position: 'absolute', top: -16, right: -16, width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.05)' },
  summaryBlob2: { position: 'absolute', bottom: -12, left: -12, width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.05)' },
  summaryTitle: { ...Typography.labelMini, color: 'rgba(250, 247, 240, 0.7)', marginBottom: 12 },
  summaryGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryCol: { flex: 1 },
  summaryColHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  summaryColLabel: { ...Typography.overline, fontSize: 8, color: 'rgba(250, 247, 240, 0.5)' },
  summaryColVal: { ...Typography.body, fontFamily: 'Inter_700Bold', color: Colors.mint },
  countsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10, marginBottom: 12 },
  countBox: { flex: 1, backgroundColor: Colors.cream, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: Colors.paper },
  countHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  countLabel: { ...Typography.labelMini, color: Colors.inkMuted },
  countVal: { ...Typography.statValue, color: Colors.ink },
  searchWrap: { paddingHorizontal: 16, marginBottom: 12 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.paper, borderRadius: 12, height: 44, paddingHorizontal: 12, borderWidth: 2, borderColor: 'transparent' },
  searchBoxFocused: { borderColor: Colors.forest, backgroundColor: Colors.cream },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, ...Typography.body },
  hScroll: { paddingHorizontal: 16, gap: 8, marginBottom: 12 },
  filterChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: Colors.cream, borderWidth: 1, borderColor: Colors.paper },
  filterChipActive: { backgroundColor: Colors.forest, borderColor: Colors.forest },
  filterTxt: { ...Typography.labelMini, color: Colors.inkMuted },
  filterTxtActive: { color: Colors.cream },
  list: { paddingHorizontal: 16 },
  sectionWrap: { marginBottom: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  sectionTitle: { ...Typography.overline, fontSize: 9, color: Colors.inkMuted },
  badge: { backgroundColor: Colors.paper, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  badgeTxt: { ...Typography.labelMini, fontSize: 9, color: Colors.ink },
  emptyState: { alignItems: 'center', padding: 32, marginTop: 24 },
  emptyIcon: { marginBottom: 16 },
  emptyTitle: { ...Typography.sectionHeader, marginBottom: 8 },
  emptyDesc: { ...Typography.body, color: Colors.inkMuted, textAlign: 'center' },
  card: { backgroundColor: Colors.cream, borderRadius: 16, padding: 12, marginBottom: 10, borderLeftWidth: 4, shadowColor: Colors.ink, shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 1, borderWidth: 1, borderColor: Colors.paper },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  avatarTxt: { ...Typography.body, fontFamily: 'Inter_700Bold' },
  cardInfo: { flex: 1 },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  cardName: { ...Typography.body, fontFamily: 'Inter_600SemiBold' },
  typeBadge: { backgroundColor: Colors.paper, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  typeBadgeTxt: { ...Typography.labelMini, fontSize: 9, textTransform: 'capitalize' },
  cardPhone: { ...Typography.labelMini, color: Colors.inkMuted, marginTop: 4 },
  cardRight: { alignItems: 'flex-end' },
  cardAmount: { ...Typography.body, fontFamily: 'Inter_700Bold' },
  cardDue: { ...Typography.labelMini, fontSize: 9, color: Colors.inkMuted, marginTop: 2 },
  settledBadge: { borderWidth: 1, borderColor: Colors.paper, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  settledTxt: { ...Typography.labelMini, fontSize: 9, color: Colors.inkMuted },
  cardActions: { flexDirection: 'row', gap: 8, marginTop: 12, paddingLeft: 56 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  actionTxt: { ...Typography.labelMini, fontSize: 9, fontFamily: 'Inter_600SemiBold' },
  fabContainer: { position: 'absolute', right: 16, alignItems: 'center', gap: 12 },
  fabBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.forest, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.forest, shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
});
