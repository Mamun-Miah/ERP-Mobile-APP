import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { TrendingUp, TrendingDown, ShoppingCart, ShoppingBag, Wallet, Landmark, Scale, ArrowUpRight, ArrowDownRight } from 'lucide-react-native';
import { formatAmountShort, CURRENCY_SYMBOL } from '../../lib/constants';
import type { DashboardStats } from '../../lib/types';
import { Colors, Typography } from '../../lib/theme';

function abbreviateAmount(minorUnits: number): string {
  const major = minorUnits / 100;
  if (major >= 100000) return `${CURRENCY_SYMBOL} ${(major / 100000).toFixed(1)}L`;
  if (major >= 1000) return `${CURRENCY_SYMBOL} ${(major / 1000).toFixed(1)}K`;
  return `${CURRENCY_SYMBOL} ${Math.floor(major)}`;
}

export function DashboardCards({ stats }: { stats: DashboardStats | null }) {
  const router = useRouter();
  const toReceive = stats?.toReceive ?? 0;
  const toGive = stats?.toGive ?? 0;
  const netBalance = toReceive - toGive;
  const isPositive = netBalance >= 0;

  const METRIC_CARDS = [
    { key: 'toReceive', label: 'To Receive', color: Colors.mint, borderColor: Colors.mint, iconBg: 'rgba(47, 143, 110, 0.1)', icon: <TrendingUp size={16} color={Colors.mint} />, trend: 12 },
    { key: 'toGive', label: 'To Give', color: Colors.rose, borderColor: Colors.rose, iconBg: 'rgba(196, 84, 58, 0.1)', icon: <TrendingDown size={16} color={Colors.rose} />, trend: -8 },
    { key: 'salesThisMonth', label: 'Sales', color: Colors.mint, borderColor: Colors.mint, iconBg: 'rgba(47, 143, 110, 0.1)', icon: <ShoppingCart size={16} color={Colors.mint} />, trend: 15 },
    { key: 'purchaseThisMonth', label: 'Purchase', color: Colors.amber, borderColor: Colors.amber, iconBg: 'rgba(232, 163, 61, 0.1)', icon: <ShoppingBag size={16} color={Colors.amber} />, trend: -3 },
    { key: 'expenseThisMonth', label: 'Expense', color: Colors.rose, borderColor: Colors.rose, iconBg: 'rgba(196, 84, 58, 0.1)', icon: <Wallet size={16} color={Colors.rose} />, trend: 5 },
    { key: 'totalBalance', label: 'Cash & Bank', color: Colors.forest, borderColor: Colors.forest, iconBg: 'rgba(15, 61, 46, 0.1)', icon: <Landmark size={16} color={Colors.forest} />, trend: 9 },
  ] as const;

  return (
    <View style={s.container}>
      {/* Net Balance Summary Card */}
      <View style={s.px}>
        <Pressable style={[s.netCard, { backgroundColor: isPositive ? Colors.mint : Colors.rose }]} onPress={() => router.push('/parties')}>
          <View style={[s.bgCircle, { top: -24, right: -24, width: 112, height: 112 }]} />
          <View style={[s.bgCircle, { bottom: -16, left: -16, width: 80, height: 80 }]} />
          <View style={s.netHeader}>
            <Scale size={16} color="rgba(255,255,255,0.8)" />
            <Text style={s.netLabel}>Net Balance</Text>
          </View>
          <Text style={s.netAmount}>{isPositive ? '+' : '-'}{abbreviateAmount(Math.abs(netBalance))}</Text>
          <View style={s.netBreakdown}>
            <View style={s.netItem}>
              <TrendingUp size={12} color="rgba(255,255,255,0.7)" />
              <Text style={s.netItemText}>To Receive: {formatAmountShort(toReceive)}</Text>
            </View>
            <Text style={s.netDivider}>−</Text>
            <View style={s.netItem}>
              <TrendingDown size={12} color="rgba(255,255,255,0.7)" />
              <Text style={s.netItemText}>To Give: {formatAmountShort(toGive)}</Text>
            </View>
          </View>
        </Pressable>
      </View>

      {/* Horizontal Scrollable Metric Cards */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hScroll}>
        {METRIC_CARDS.map((card) => {
          const value = stats?.[card.key] ?? 0;
          const isTrendUp = card.trend >= 0;
          
          const handlePress = () => {
            if (card.key === 'toReceive' || card.key === 'toGive') router.push('/parties');
            else if (card.key === 'totalBalance') router.push('/(screens)/accounts');
            else router.push('/transactions');
          };

          return (
            <Pressable key={card.key} style={[s.metricCard, { borderLeftColor: card.borderColor }]} onPress={handlePress}>
              <View style={s.metricHeader}>
                <Text style={s.metricLabel}>{card.label}</Text>
                <View style={[s.metricIconBox, { backgroundColor: card.iconBg }]}>{card.icon}</View>
              </View>
              <Text style={[s.metricAmount, { color: card.color }]}>{abbreviateAmount(value)}</Text>
              <View style={s.trendRow}>
                {isTrendUp ? <ArrowUpRight size={10} color="#10b981" /> : <ArrowDownRight size={10} color="#ef4444" />}
                <Text style={[s.trendText, { color: isTrendUp ? '#10b981' : '#ef4444' }]}>{Math.abs(card.trend)}% vs last month</Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { marginTop: 12, marginBottom: 12 },
  px: { paddingHorizontal: 16 },
  netCard: { borderRadius: 16, padding: 16, overflow: 'hidden', elevation: 4, shadowColor: Colors.ink, shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  bgCircle: { position: 'absolute', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)' },
  netHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  netLabel: { ...Typography.overline, color: 'rgba(255,255,255,0.8)' },
  netAmount: { ...Typography.hero, fontSize: 28, color: '#ffffff', marginBottom: 12 },
  netBreakdown: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  netItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  netItemText: { ...Typography.labelMini, color: 'rgba(255,255,255,0.7)' },
  netDivider: { fontSize: 10, color: 'rgba(255,255,255,0.7)' },
  hScroll: { paddingHorizontal: 16, gap: 12, paddingBottom: 8, paddingTop: 12 },
  metricCard: { width: 160, backgroundColor: Colors.cream, borderRadius: 12, borderLeftWidth: 4, padding: 12, elevation: 2, shadowColor: Colors.ink, shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, borderWidth: 1, borderColor: Colors.paper },
  metricHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
  metricLabel: { ...Typography.labelMini, color: Colors.inkMuted },
  metricIconBox: { padding: 4, borderRadius: 999 },
  metricAmount: { ...Typography.statValue, marginBottom: 4 },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  trendText: { ...Typography.overline, fontSize: 9, letterSpacing: 0, textTransform: 'none' },
});
