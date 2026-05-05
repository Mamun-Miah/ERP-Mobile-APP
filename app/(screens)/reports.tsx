import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, TrendingUp, TrendingDown, Users, Package, ArrowUpRight, ArrowDownLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const MOCK_TOP_CUSTOMERS = [
  { name: 'Rahim Store', amount: 550000, direction: 'to_receive' },
  { name: 'Karim Traders', amount: 350000, direction: 'to_receive' },
];

const MOCK_TOP_SUPPLIERS = [
  { name: 'ABC Suppliers', amount: 700000, direction: 'to_give' },
  { name: 'Global Distributors', amount: 600000, direction: 'to_give' },
];

const MOCK_ACCOUNT_BALANCES = [
  { name: 'Cash', type: 'cash', balance: 1850000, icon: '💵' },
  { name: 'Dutch Bangla Bank', type: 'bank', balance: 2450000, icon: '🏦' },
  { name: 'bKash', type: 'mobile_wallet', balance: 680000, icon: '📱' },
];

function formatTk(amount: number) {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export default function ReportsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'sales' | 'purchases' | 'cashflow'>('overview');

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Reports</Text>
      </View>

      <View style={s.tabsWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tabsScroll}>
          {(['overview', 'sales', 'purchases', 'cashflow'] as const).map((tab) => (
            <Pressable
              key={tab}
              style={[s.tabBtn, activeTab === tab && s.tabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[s.tabTxt, activeTab === tab && s.tabTxtActive]}>
                {tab === 'cashflow' ? 'Cash Flow' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && (
          <View style={s.tabContent}>
            <View style={s.gradCardOverview}>
              <Text style={s.gcLbl}>Net Profit</Text>
              <Text style={s.gcVal}>{formatTk(1280000)}</Text>
              <View style={s.gcTrendRow}>
                <TrendingUp size={14} color="#d1fae5" />
                <Text style={s.gcTrendTxt}>+21.9% from last month</Text>
              </View>
            </View>

            <View style={s.card}>
              <View style={s.ovRow}>
                <View style={s.ovCol}>
                  <Text style={s.ovLbl}>Revenue</Text>
                  <Text style={[s.ovVal, { color: '#059669' }]}>{formatTk(3520000)}</Text>
                  <View style={s.ovTrend}><ArrowUpRight size={12} color="#10b981" /><Text style={[s.ovTrendTxt, { color: '#10b981' }]}>+10%</Text></View>
                </View>
                <View style={s.ovCol}>
                  <Text style={s.ovLbl}>Expenses</Text>
                  <Text style={[s.ovVal, { color: '#ef4444' }]}>{formatTk(2240000)}</Text>
                  <View style={s.ovTrend}><ArrowUpRight size={12} color="#f87171" /><Text style={[s.ovTrendTxt, { color: '#f87171' }]}>+4.2%</Text></View>
                </View>
                <View style={s.ovCol}>
                  <Text style={s.ovLbl}>Margin</Text>
                  <Text style={[s.ovVal, { color: '#d97706' }]}>36.4%</Text>
                  <View style={s.ovTrend}><TrendingUp size={12} color="#f59e0b" /><Text style={[s.ovTrendTxt, { color: '#f59e0b' }]}>+2.1%</Text></View>
                </View>
              </View>
            </View>

            <View style={s.card}>
              <View style={s.cHeader}><Text style={s.cTitle}>Monthly Trend</Text></View>
              <View style={s.chartPlaceholder}>
                <Text style={s.cpTxt}>[ Chart Placeholder ]</Text>
                <Text style={s.cpSub}>Revenue, Expenses, Profit</Text>
              </View>
            </View>

            <View style={s.card}>
              <View style={s.cHeader}><Text style={s.cTitle}>Top Customers</Text><Users size={16} color="#059669" /></View>
              <View style={s.cBody}>
                {MOCK_TOP_CUSTOMERS.map((c, i) => (
                  <View key={c.name} style={s.cRow}>
                    <View style={s.cNumWrap}><Text style={s.cNum}>{i+1}</Text></View>
                    <Text style={s.cName}>{c.name}</Text>
                    <View style={s.cAmtWrap}>
                      <Text style={[s.cAmt, { color: '#059669' }]}>{formatTk(c.amount)}</Text>
                      <Text style={s.cDir}>to receive</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'sales' && (
          <View style={s.tabContent}>
            <View style={s.gradCardSales}>
              <Text style={s.gcLbl}>Total Sales This Month</Text>
              <Text style={s.gcVal}>{formatTk(3520000)}</Text>
              <View style={s.gcTrendRow}>
                <TrendingUp size={14} color="#d1fae5" />
                <Text style={s.gcTrendTxt}>+10% vs last month</Text>
              </View>
            </View>

            <View style={s.card}>
              <View style={s.cHeader}><Text style={s.cTitle}>Sales by Category</Text></View>
              <View style={s.chartPlaceholder}><Text style={s.cpTxt}>[ Bar Chart Placeholder ]</Text></View>
            </View>
          </View>
        )}

        {activeTab === 'purchases' && (
          <View style={s.tabContent}>
            <View style={s.gradCardPurch}>
              <Text style={s.gcLbl}>Total Purchases This Month</Text>
              <Text style={s.gcVal}>{formatTk(2240000)}</Text>
              <View style={s.gcTrendRow}>
                <TrendingDown size={14} color="#ffedd5" />
                <Text style={[s.gcTrendTxt, { color: '#ffedd5' }]}>+4.2% vs last month</Text>
              </View>
            </View>

            <View style={s.card}>
              <View style={s.cHeader}><Text style={s.cTitle}>Top Suppliers</Text></View>
              <View style={s.cBody}>
                {MOCK_TOP_SUPPLIERS.map((sItem, i) => (
                  <View key={sItem.name} style={s.cRow}>
                    <View style={[s.cNumWrap, { backgroundColor: '#fff7ed' }]}><Text style={[s.cNum, { color: '#ea580c' }]}>{i+1}</Text></View>
                    <Text style={s.cName}>{sItem.name}</Text>
                    <Text style={[s.cAmt, { color: '#ea580c' }]}>{formatTk(sItem.amount)}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'cashflow' && (
          <View style={s.tabContent}>
            <View style={s.card}>
              <View style={s.cfRow}>
                <View style={[s.cfCol, s.cfColBorder, { backgroundColor: '#ecfdf5' }]}>
                  <View style={s.cfHead}><ArrowDownLeft size={16} color="#059669" /><Text style={s.cfHeadTxtIn}>Cash In</Text></View>
                  <Text style={s.cfValIn}>{formatTk(730000)}</Text>
                </View>
                <View style={[s.cfCol, { backgroundColor: '#fef2f2' }]}>
                  <View style={s.cfHead}><ArrowUpRight size={16} color="#ef4444" /><Text style={s.cfHeadTxtOut}>Cash Out</Text></View>
                  <Text style={s.cfValOut}>{formatTk(428000)}</Text>
                </View>
              </View>
              <View style={s.cfFoot}>
                <Text style={s.cfFootLbl}>Net Cash Flow</Text>
                <Text style={s.cfFootVal}>+{formatTk(302000)}</Text>
              </View>
            </View>

            <View style={s.card}>
              <View style={s.cHeader}><Text style={s.cTitle}>Account Balances</Text></View>
              <View style={s.cBody}>
                {MOCK_ACCOUNT_BALANCES.map((a) => (
                  <View key={a.name} style={s.accRow}>
                    <View style={s.accIconBox}><Text style={s.accIconTxt}>{a.icon}</Text></View>
                    <View style={s.accInfo}>
                      <Text style={s.accName}>{a.name}</Text>
                      <Text style={s.accType}>{a.type.replace('_', ' ')}</Text>
                    </View>
                    <Text style={s.accBal}>{formatTk(a.balance)}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  tabsWrap: { backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  tabsScroll: { paddingHorizontal: 16, paddingVertical: 8, gap: 8 },
  tabBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, backgroundColor: '#f3f4f6' },
  tabBtnActive: { backgroundColor: '#111827' },
  tabTxt: { fontSize: 14, fontWeight: '500', color: '#4b5563' },
  tabTxtActive: { color: '#ffffff' },
  scroll: { padding: 16, paddingBottom: 40 },
  tabContent: { gap: 16 },
  gradCardOverview: { backgroundColor: '#059669', borderRadius: 16, padding: 20 },
  gradCardSales: { backgroundColor: '#10b981', borderRadius: 16, padding: 20 },
  gradCardPurch: { backgroundColor: '#ea580c', borderRadius: 16, padding: 20 },
  gcLbl: { fontSize: 12, fontWeight: '500', color: 'rgba(255,255,255,0.8)' },
  gcVal: { fontSize: 32, fontWeight: '700', color: '#ffffff', marginTop: 4 },
  gcTrendRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  gcTrendTxt: { fontSize: 12, fontWeight: '500', color: '#d1fae5' },
  card: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden' },
  ovRow: { flexDirection: 'row', padding: 16 },
  ovCol: { flex: 1 },
  ovLbl: { fontSize: 12, color: '#9ca3af', marginBottom: 4 },
  ovVal: { fontSize: 16, fontWeight: '700' },
  ovTrend: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 4 },
  ovTrendTxt: { fontSize: 10, fontWeight: '600' },
  cHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  cTitle: { fontSize: 14, fontWeight: '600', color: '#374151' },
  chartPlaceholder: { height: 200, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb' },
  cpTxt: { fontSize: 14, color: '#9ca3af', fontWeight: '500' },
  cpSub: { fontSize: 12, color: '#d1d5db', marginTop: 4 },
  cBody: { padding: 16, gap: 12 },
  cRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cNumWrap: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#ecfdf5', alignItems: 'center', justifyContent: 'center' },
  cNum: { fontSize: 12, fontWeight: '700', color: '#059669' },
  cName: { flex: 1, fontSize: 14, fontWeight: '500', color: '#1f2937' },
  cAmtWrap: { alignItems: 'flex-end' },
  cAmt: { fontSize: 14, fontWeight: '600' },
  cDir: { fontSize: 10, color: '#9ca3af' },
  cfRow: { flexDirection: 'row' },
  cfCol: { flex: 1, padding: 16 },
  cfColBorder: { borderRightWidth: 1, borderRightColor: '#f3f4f6' },
  cfHead: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  cfHeadTxtIn: { fontSize: 12, fontWeight: '500', color: '#059669' },
  cfHeadTxtOut: { fontSize: 12, fontWeight: '500', color: '#ef4444' },
  cfValIn: { fontSize: 20, fontWeight: '700', color: '#047857' },
  cfValOut: { fontSize: 20, fontWeight: '700', color: '#b91c1c' },
  cfFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, backgroundColor: '#f9fafb', borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  cfFootLbl: { fontSize: 12, color: '#6b7280' },
  cfFootVal: { fontSize: 14, fontWeight: '700', color: '#059669' },
  accRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#f9fafb', padding: 12, borderRadius: 12 },
  accIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  accIconTxt: { fontSize: 20 },
  accInfo: { flex: 1 },
  accName: { fontSize: 14, fontWeight: '500', color: '#1f2937' },
  accType: { fontSize: 12, color: '#9ca3af', textTransform: 'capitalize', marginTop: 2 },
  accBal: { fontSize: 14, fontWeight: '700', color: '#1f2937' },
});
