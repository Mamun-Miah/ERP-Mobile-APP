import React, { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Animated, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Plus, Package, AlertTriangle, TrendingUp, BarChart3 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, CURRENCY_SYMBOL } from '../../lib/constants';
import type { Item } from '../../lib/types';
import { Colors, Typography } from '../../lib/theme';

const MOCK_ITEMS: Item[] = [
  { id: 'item-1', businessId: 'biz-1', name: 'Mum Water 1L', shortCode: 'MW1', salePrice: 3000, purchasePrice: 2200, unitName: 'pcs', openingStock: 200, currentStock: 150, lowStockAlert: true, lowStockThreshold: 20, isActive: true, createdAt: '2025-01-01', updatedAt: '2025-03-01', categoryName: 'Beverages' },
  { id: 'item-2', businessId: 'biz-1', name: 'Rice (5kg)', shortCode: 'RC5', salePrice: 45000, purchasePrice: 38000, unitName: 'bag', openingStock: 100, currentStock: 50, lowStockAlert: true, lowStockThreshold: 10, isActive: true, createdAt: '2025-01-05', updatedAt: '2025-03-02', categoryName: 'Grains' },
  { id: 'item-6', businessId: 'biz-1', name: 'Flour (2kg)', shortCode: 'FL2', salePrice: 6000, purchasePrice: 4800, unitName: 'bag', openingStock: 80, currentStock: 5, lowStockAlert: true, lowStockThreshold: 10, isActive: true, createdAt: '2025-02-10', updatedAt: '2025-02-20', categoryName: 'Grains' },
  { id: 'item-10', businessId: 'biz-1', name: 'Candle (6pk)', shortCode: 'CD6', salePrice: 5500, purchasePrice: 3800, unitName: 'set', openingStock: 100, currentStock: 0, lowStockAlert: true, lowStockThreshold: 10, isActive: true, createdAt: '2025-03-01', updatedAt: '2025-03-01', categoryName: 'Household' },
];

export default function InventoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all'|'low_stock'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const totalItems = MOCK_ITEMS.length;
  const lowStockItems = MOCK_ITEMS.filter(i => i.lowStockAlert && i.currentStock <= i.lowStockThreshold && i.currentStock > 0).length;
  const outOfStockItems = MOCK_ITEMS.filter(i => i.currentStock === 0).length;
  const totalValue = MOCK_ITEMS.reduce((s, i) => s + (i.currentStock * i.salePrice), 0);
  const categories = [...new Set(MOCK_ITEMS.map(i => i.categoryName).filter(Boolean))];

  const filtered = useMemo(() => {
    return MOCK_ITEMS.filter((item) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || item.name.toLowerCase().includes(q) || item.shortCode?.toLowerCase().includes(q);
      const matchesFilter = activeFilter === 'all' || (activeFilter === 'low_stock' && item.lowStockAlert && item.currentStock <= item.lowStockThreshold);
      const matchesCategory = categoryFilter === 'all' || item.categoryName === categoryFilter;
      return matchesSearch && matchesFilter && matchesCategory;
    });
  }, [searchQuery, activeFilter, categoryFilter]);

  const renderChip = (key: string, label: string, current: string, setter: any) => {
    const isActive = current === key;
    return (
      <Pressable key={key} onPress={() => setter(key)} style={[s.chip, isActive && s.chipActive]}>
        <Text style={[s.chipTxt, isActive && s.chipTxtActive]}>{label}</Text>
      </Pressable>
    );
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Text style={s.headerTitle}>Inventory</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Summary Row */}
        <Animated.View style={[s.summaryRow, { opacity: fadeAnim }]}>
          <View style={s.summaryBox}>
            <View style={s.summaryBoxHeader}><Package size={14} color={Colors.mint} /><Text style={s.summaryBoxLabel}>Items</Text></View>
            <Text style={s.summaryBoxVal}>{totalItems}</Text>
          </View>
          <View style={s.summaryBox}>
            <View style={s.summaryBoxHeader}><AlertTriangle size={14} color={Colors.amber} /><Text style={s.summaryBoxLabel}>Low Stock</Text></View>
            <Text style={[s.summaryBoxVal, { color: Colors.amber }]}>{lowStockItems}</Text>
          </View>
          <View style={s.summaryBox}>
            <View style={s.summaryBoxHeader}><TrendingUp size={14} color={Colors.mint} /><Text style={s.summaryBoxLabel}>Value</Text></View>
            <Text style={[s.summaryBoxVal, { fontSize: 14, color: Colors.mint }]}>{CURRENCY_SYMBOL} {(totalValue / 100).toLocaleString('en-BD')}</Text>
          </View>
        </Animated.View>

        {/* Value Banner */}
        <View style={s.valueBanner}>
          <View>
            <Text style={s.valueBannerLabel}>Total Inventory Value</Text>
            <Text style={s.valueBannerAmount}>{CURRENCY_SYMBOL} {(totalValue / 100).toLocaleString('en-BD')}</Text>
          </View>
          <View style={s.valueBannerIconBox}><TrendingUp size={16} color={Colors.mint} /></View>
        </View>

        {/* Search Input */}
        <View style={s.searchBox}>
          <Search size={18} color="#9ca3af" style={s.searchIcon} />
          <TextInput
            style={s.searchInput}
            placeholder="Search items..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Scroll */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
          {renderChip('all', 'All Items', activeFilter, setActiveFilter)}
          {renderChip('low_stock', 'Low Stock', activeFilter, setActiveFilter)}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
          {renderChip('all', 'All Categories', categoryFilter, setCategoryFilter)}
          {categories.map(c => renderChip(c!, c!, categoryFilter, setCategoryFilter))}
        </ScrollView>

        {/* Item List */}
        {filtered.length === 0 ? (
          <View style={s.emptyState}>
            <Package size={48} color="#9ca3af" style={s.emptyIcon} />
            <Text style={s.emptyTitle}>No Items Found</Text>
            <Text style={s.emptyDesc}>Add items to track stock and prices.</Text>
          </View>
        ) : (
          <View style={s.list}>
            {filtered.map(item => <InventoryCard key={item.id} item={item} />)}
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

function InventoryCard({ item }: { item: Item }) {
  const isOutOfStock = item.currentStock === 0;
  const isLowStock = item.lowStockAlert && item.currentStock <= item.lowStockThreshold && !isOutOfStock;
  const stockPercent = item.openingStock > 0 ? (item.currentStock / item.openingStock) * 100 : 0;
  
  const profitAmount = item.salePrice - item.purchasePrice;
  const profitMargin = item.salePrice > 0 ? ((profitAmount / item.salePrice) * 100).toFixed(1) : '0';

  const sColor = isOutOfStock ? Colors.rose : isLowStock ? Colors.amber : Colors.mint;
  const sBg = isOutOfStock ? 'rgba(196, 84, 58, 0.1)' : isLowStock ? 'rgba(232, 163, 61, 0.1)' : 'rgba(47, 143, 110, 0.1)';
  const label = isOutOfStock ? 'Out of Stock' : isLowStock ? 'Low Stock' : 'In Stock';

  return (
    <View style={s.card}>
      {isLowStock && <View style={[s.ribbon, { backgroundColor: Colors.amber }]}><Text style={s.ribbonTxt}>LOW</Text></View>}
      {isOutOfStock && <View style={[s.ribbon, { backgroundColor: Colors.rose }]}><Text style={s.ribbonTxt}>OUT</Text></View>}

      <View style={s.cardInner}>
        <View style={[s.iconBox, { backgroundColor: sBg }]}><Text style={[s.iconTxt, { color: sColor }]}>{item.shortCode?.slice(0, 2) || item.name.slice(0, 2).toUpperCase()}</Text></View>
        
        <View style={s.cardBody}>
          <View style={s.cardTitleRow}>
            <Text style={s.cardTitle} numberOfLines={1}>{item.name}</Text>
            {!isLowStock && !isOutOfStock && <View style={s.dot} />}
          </View>
          <Text style={s.priceTxt}><Text style={{ color: Colors.mint }}>Sale: {formatAmount(item.salePrice)}</Text> • Cost: {formatAmount(item.purchasePrice)}</Text>
          
          <View style={s.stockWrap}>
            <View style={s.stockRow}>
              <Text style={[s.stockLabel, { color: sColor }]}>{label}</Text>
              <Text style={s.stockVal}>{item.currentStock} / {item.openingStock} {item.unitName}</Text>
            </View>
            <View style={s.barBg}>
              <View style={[s.barFill, { width: `${Math.min(stockPercent, 100)}%`, backgroundColor: sColor }]} />
            </View>
          </View>
        </View>

        <View style={s.cardRight}>
          {item.categoryName && <View style={s.catBadge}><Text style={s.catBadgeTxt}>{item.categoryName}</Text></View>}
          <View style={s.profitBox}>
            <Text style={s.profitLabel}>Profit</Text>
            <Text style={s.profitAmount}>+{CURRENCY_SYMBOL} {(profitAmount / 100).toLocaleString('en-BD')}</Text>
            <Text style={s.profitMargin}>{profitMargin}% margin</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: { paddingHorizontal: 16, paddingBottom: 12, backgroundColor: Colors.cream },
  headerTitle: { ...Typography.sectionHeader },
  scroll: { paddingBottom: 100 },
  summaryRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10, marginTop: 12, marginBottom: 12 },
  summaryBox: { flex: 1, backgroundColor: Colors.cream, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: Colors.paper },
  summaryBoxHeader: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  summaryBoxLabel: { ...Typography.labelMini, color: Colors.inkMuted },
  summaryBoxVal: { ...Typography.statValue, color: Colors.ink },
  valueBanner: { marginHorizontal: 16, marginBottom: 12, backgroundColor: 'rgba(47, 143, 110, 0.1)', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: Colors.paper, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  valueBannerLabel: { ...Typography.labelMini, color: Colors.mint },
  valueBannerAmount: { ...Typography.statValue, color: Colors.mint, fontSize: 16 },
  valueBannerIconBox: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(47, 143, 110, 0.1)', alignItems: 'center', justifyContent: 'center' },
  searchBox: { marginHorizontal: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.paper, borderRadius: 12, height: 44, paddingHorizontal: 12 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, ...Typography.body },
  hScroll: { paddingHorizontal: 16, gap: 8, marginBottom: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: Colors.cream, borderWidth: 1, borderColor: Colors.paper },
  chipActive: { backgroundColor: Colors.forest, borderColor: Colors.forest },
  chipTxt: { ...Typography.labelMini, color: Colors.inkMuted },
  chipTxtActive: { color: Colors.cream },
  list: { paddingHorizontal: 16, marginTop: 8 },
  emptyState: { alignItems: 'center', padding: 32, marginTop: 24 },
  emptyIcon: { marginBottom: 16 },
  emptyTitle: { ...Typography.sectionHeader, marginBottom: 8 },
  emptyDesc: { ...Typography.body, color: Colors.inkMuted, textAlign: 'center' },
  card: { backgroundColor: Colors.cream, borderRadius: 16, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: Colors.paper, shadowColor: Colors.ink, shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 1, overflow: 'hidden' },
  ribbon: { position: 'absolute', top: 8, right: -28, width: 100, transform: [{ rotate: '45deg' }], alignItems: 'center', zIndex: 10 },
  ribbonTxt: { fontSize: 8, fontWeight: '700', color: '#ffffff', paddingVertical: 2, fontFamily: 'Inter_700Bold' },
  cardInner: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconTxt: { ...Typography.body, fontFamily: 'Inter_700Bold' },
  cardBody: { flex: 1 },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  cardTitle: { ...Typography.body, fontFamily: 'Inter_600SemiBold' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.mint },
  priceTxt: { ...Typography.labelMini, fontSize: 9, marginTop: 4 },
  stockWrap: { marginTop: 8 },
  stockRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  stockLabel: { ...Typography.labelMini, fontSize: 9, fontFamily: 'Inter_600SemiBold' },
  stockVal: { ...Typography.labelMini, fontSize: 9 },
  barBg: { height: 6, backgroundColor: Colors.paper, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
  cardRight: { alignItems: 'flex-end', gap: 8 },
  catBadge: { backgroundColor: Colors.paper, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  catBadgeTxt: { ...Typography.labelMini, fontSize: 9 },
  profitBox: { alignItems: 'flex-end' },
  profitLabel: { ...Typography.labelMini, fontSize: 8 },
  profitAmount: { ...Typography.labelMini, fontFamily: 'Inter_600SemiBold', color: Colors.mint, fontSize: 11 },
  profitMargin: { ...Typography.labelMini, fontSize: 8, color: Colors.mint },
  fabContainer: { position: 'absolute', right: 16, alignItems: 'center', gap: 12 },
  fabBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.forest, alignItems: 'center', justifyContent: 'center', shadowColor: Colors.forest, shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 8 },
});
