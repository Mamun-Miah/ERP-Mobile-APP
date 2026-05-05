import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Star, TrendingUp, Users, Award } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface StaffMember {
  id: string;
  name: string;
  phone: string;
  role: 'Owner' | 'Cashier' | 'Sales Person' | 'Manager';
  isActive: boolean;
  salesThisMonth: number;
  transactionsHandled: number;
  rating: number;
}

const MOCK_STAFF: StaffMember[] = [
  { id: '1', name: 'Mamun Hossain', phone: '+880 1712-345678', role: 'Owner', isActive: true, salesThisMonth: 125000, transactionsHandled: 87, rating: 4.8 },
  { id: '2', name: 'Karim Uddin', phone: '+880 1898-765432', role: 'Cashier', isActive: true, salesThisMonth: 85000, transactionsHandled: 124, rating: 4.5 },
  { id: '3', name: 'Rahim Sheikh', phone: '+880 1543-212345', role: 'Sales Person', isActive: false, salesThisMonth: 42000, transactionsHandled: 45, rating: 3.9 },
  { id: '4', name: 'Sadia Akter', phone: '+880 1611-998877', role: 'Manager', isActive: true, salesThisMonth: 98000, transactionsHandled: 62, rating: 4.7 },
];

const ROLE_COLORS: Record<string, { bg: string; text: string }> = {
  Owner: { bg: '#fef3c7', text: '#b45309' },
  Cashier: { bg: '#e0f2fe', text: '#0369a1' },
  'Sales Person': { bg: '#d1fae5', text: '#047857' },
  Manager: { bg: '#ede9fe', text: '#6d28d9' },
};

function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function formatTk(amount: number): string {
  return `৳${(amount / 1000).toFixed(0)}K`;
}

function RatingStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <View style={s.starsRow}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          color={i < fullStars ? '#fbbf24' : (i === fullStars && hasHalf ? '#fbbf24' : '#d1d5db')}
          fill={i < fullStars ? '#fbbf24' : (i === fullStars && hasHalf ? '#fbbf24' : 'transparent')}
        />
      ))}
      <Text style={s.ratingTxt}>{rating}</Text>
    </View>
  );
}

export default function StaffScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<'staff' | 'performance'>('staff');
  const [perfFilter, setPerfFilter] = useState<'week' | 'month' | 'all'>('month');

  const handleAddStaff = () => router.push('/(screens)/add-staff');

  const totalStaff = MOCK_STAFF.length;
  const activeToday = MOCK_STAFF.filter(s => s.isActive).length;
  const topPerformer = MOCK_STAFF.reduce((top, s) => (s.salesThisMonth > top.salesThisMonth ? s : top), MOCK_STAFF[0]);

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Manage Staff</Text>
        <Pressable onPress={handleAddStaff} style={s.addBtn}>
          <Plus size={20} color="#059669" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.sumGrid}>
          <View style={s.sumCard}>
            <Users size={16} color="#059669" style={{ marginBottom: 4 }} />
            <Text style={s.sumVal}>{totalStaff}</Text>
            <Text style={s.sumLbl}>Total Staff</Text>
          </View>
          <View style={s.sumCard}>
            <View style={s.activeDotOuter}><View style={s.activeDotInner} /></View>
            <Text style={s.sumVal}>{activeToday}</Text>
            <Text style={s.sumLbl}>Active Today</Text>
          </View>
          <View style={s.sumCard}>
            <Award size={16} color="#f59e0b" style={{ marginBottom: 4 }} />
            <Text style={s.sumVal2} numberOfLines={1}>{topPerformer.name.split(' ')[0]}</Text>
            <Text style={s.sumLbl}>Top Performer</Text>
          </View>
        </View>

        <View style={s.tabsWrap}>
          <View style={s.tabsBg}>
            <Pressable style={[s.tabBtn, activeTab === 'staff' && s.tabBtnAct]} onPress={() => setActiveTab('staff')}>
              <Text style={[s.tabTxt, activeTab === 'staff' && s.tabTxtAct]}>Staff List</Text>
            </Pressable>
            <Pressable style={[s.tabBtn, activeTab === 'performance' && s.tabBtnAct]} onPress={() => setActiveTab('performance')}>
              <Text style={[s.tabTxt, activeTab === 'performance' && s.tabTxtAct]}>Performance</Text>
            </Pressable>
          </View>
        </View>

        {activeTab === 'staff' && (
          <View style={s.staffList}>
            {MOCK_STAFF.map(staff => (
              <Pressable key={staff.id} style={s.sCard}>
                <View style={s.sAvBox}>
                  <Text style={s.sAvTxt}>{getInitials(staff.name)}</Text>
                  <View style={[s.sStatDot, { backgroundColor: staff.isActive ? '#10b981' : '#9ca3af' }]} />
                </View>
                <View style={s.sInfo}>
                  <View style={s.sHead}>
                    <Text style={s.sName} numberOfLines={1}>{staff.name}</Text>
                    <View style={[s.sRoleBadge, { backgroundColor: ROLE_COLORS[staff.role]?.bg || '#f3f4f6' }]}>
                      <Text style={[s.sRoleTxt, { color: ROLE_COLORS[staff.role]?.text || '#374151' }]}>{staff.role}</Text>
                    </View>
                  </View>
                  <Text style={s.sPhone}>{staff.phone}</Text>
                  <View style={s.sMetrics}>
                    <View style={s.sMetRow}><TrendingUp size={12} color="#10b981" /><Text style={s.sMetTxt}>{formatTk(staff.salesThisMonth)}</Text></View>
                    <Text style={s.sSep}>|</Text>
                    <Text style={s.sMetTxtGray}>{staff.transactionsHandled} txns</Text>
                    <Text style={s.sSep}>|</Text>
                    <RatingStars rating={staff.rating} />
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {activeTab === 'performance' && (
          <View style={s.perfWrap}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.pFilters}>
              {(['week', 'month', 'all'] as const).map(f => (
                <Pressable key={f} style={[s.pFBtn, perfFilter === f && s.pFBtnAct]} onPress={() => setPerfFilter(f)}>
                  <Text style={[s.pFTxt, perfFilter === f && s.pFTxtAct]}>
                    {f === 'week' ? 'This Week' : f === 'month' ? 'This Month' : 'All Time'}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <View style={s.chartCard}>
              <Text style={s.cCHead}>Staff Sales</Text>
              <Text style={s.cCSub}>{perfFilter === 'week' ? 'Sales this week' : perfFilter === 'month' ? 'Sales this month' : 'Total sales'}</Text>
              <View style={s.chartPh}>
                <Text style={s.cPhTxt}>[ Bar Chart Placeholder ]</Text>
              </View>
            </View>

            <View style={s.rankCard}>
              <View style={s.rCHead}><Text style={s.rCHeadTxt}>Performance Ranking</Text></View>
              <View style={s.rList}>
                {[...MOCK_STAFF].sort((a,b) => b.salesThisMonth - a.salesThisMonth).map((sItem, i) => (
                  <View key={sItem.id} style={s.rRow}>
                    <View style={[s.rRankBox, i===0?{backgroundColor:'#fef3c7'}:i===1?{backgroundColor:'#e5e7eb'}:i===2?{backgroundColor:'#ffedd5'}:{backgroundColor:'#f3f4f6'}]}>
                      <Text style={[s.rRankTxt, i===0?{color:'#b45309'}:i===1?{color:'#4b5563'}:i===2?{color:'#c2410c'}:{color:'#6b7280'}]}>{i+1}</Text>
                    </View>
                    <View style={s.rInfo}>
                      <Text style={s.rName} numberOfLines={1}>{sItem.name}</Text>
                      <RatingStars rating={sItem.rating} />
                    </View>
                    <View style={s.rAmtBox}>
                      <Text style={s.rAmt}>৳{sItem.salesThisMonth.toLocaleString()}</Text>
                      <Text style={s.rTxn}>{sItem.transactionsHandled} txns</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      <Pressable style={[s.fab, { bottom: Math.max(insets.bottom + 16, 24) }]} onPress={handleAddStaff}>
        <Plus size={24} color="#ffffff" />
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  addBtn: { padding: 4 },
  scroll: { padding: 16, paddingBottom: 100 },
  sumGrid: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  sumCard: { flex: 1, backgroundColor: '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', padding: 12, alignItems: 'center' },
  activeDotOuter: { width: 16, height: 16, borderRadius: 8, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  activeDotInner: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ffffff' },
  sumVal: { fontSize: 18, fontWeight: '700', color: '#111827' },
  sumVal2: { fontSize: 14, fontWeight: '700', color: '#111827', marginTop: 2, marginBottom: 2 },
  sumLbl: { fontSize: 10, color: '#6b7280' },
  tabsWrap: { marginBottom: 16 },
  tabsBg: { flexDirection: 'row', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 4 },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  tabBtnAct: { backgroundColor: '#059669' },
  tabTxt: { fontSize: 12, fontWeight: '600', color: '#4b5563' },
  tabTxtAct: { color: '#ffffff' },
  staffList: { gap: 12 },
  sCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#ffffff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e5e7eb', gap: 12 },
  sAvBox: { position: 'relative' },
  sAvTxt: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#d1fae5', textAlign: 'center', lineHeight: 48, fontSize: 14, fontWeight: '700', color: '#047857', overflow: 'hidden' },
  sStatDot: { position: 'absolute', bottom: -2, right: -2, width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: '#ffffff' },
  sInfo: { flex: 1 },
  sHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sName: { flex: 1, fontSize: 14, fontWeight: '600', color: '#111827' },
  sRoleBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  sRoleTxt: { fontSize: 10, fontWeight: '600' },
  sPhone: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  sMetrics: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 6 },
  sMetRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  sMetTxt: { fontSize: 10, fontWeight: '500', color: '#4b5563' },
  sSep: { fontSize: 10, color: '#d1d5db' },
  sMetTxtGray: { fontSize: 10, color: '#6b7280' },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  ratingTxt: { fontSize: 10, color: '#6b7280', marginLeft: 4 },
  perfWrap: {},
  pFilters: { gap: 8, marginBottom: 16 },
  pFBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb' },
  pFBtnAct: { backgroundColor: '#059669', borderColor: '#059669' },
  pFTxt: { fontSize: 12, fontWeight: '600', color: '#4b5563' },
  pFTxtAct: { color: '#ffffff' },
  chartCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16, marginBottom: 16 },
  cCHead: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 4 },
  cCSub: { fontSize: 10, color: '#9ca3af', marginBottom: 16 },
  chartPh: { height: 200, backgroundColor: '#f9fafb', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cPhTxt: { fontSize: 12, color: '#9ca3af', fontWeight: '500' },
  rankCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden' },
  rCHead: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  rCHeadTxt: { fontSize: 14, fontWeight: '600', color: '#111827' },
  rList: {},
  rRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  rRankBox: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  rRankTxt: { fontSize: 12, fontWeight: '700' },
  rInfo: { flex: 1 },
  rName: { fontSize: 14, fontWeight: '500', color: '#111827', marginBottom: 2 },
  rAmtBox: { alignItems: 'flex-end' },
  rAmt: { fontSize: 14, fontWeight: '700', color: '#059669' },
  rTxn: { fontSize: 10, color: '#9ca3af' },
  fab: { position: 'absolute', right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
});
