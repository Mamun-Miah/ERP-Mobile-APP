import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { TrendingUp, TrendingDown, Users, PiggyBank, Wallet, ChevronUp, ChevronDown, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography } from '../../lib/theme';

const METRICS = [
  { id: '1', label: 'Profit Margin', value: '24.5%', trend: 'up', trendVal: '+3.2%', icon: TrendingUp, bg: 'rgba(47, 143, 110, 0.1)', color: Colors.mint },
  { id: '2', label: 'Top Customer', value: 'Rahim Store', trend: 'up', trendVal: 'Tk 45K', icon: Users, bg: 'rgba(15, 61, 46, 0.1)', color: Colors.forest },
  { id: '3', label: 'Cash Runway', value: '18 days', trend: 'neutral', trendVal: '', icon: PiggyBank, bg: 'rgba(232, 163, 61, 0.1)', color: Colors.amber },
  { id: '4', label: 'Collection Rate', value: '78%', trend: 'down', trendVal: '-5%', icon: Wallet, bg: 'rgba(196, 84, 58, 0.1)', color: Colors.rose },
];

export function BusinessInsights() {
  const [expanded, setExpanded] = useState(true);
  const router = useRouter();

  return (
    <View style={s.container}>
      <Pressable style={s.card} onPress={() => setExpanded(!expanded)}>
        <View style={s.header}>
          <View style={s.hLeft}>
            <View style={s.hIcon}><TrendingUp size={14} color="#059669" /></View>
            <Text style={s.hTitle}>Business Insights</Text>
          </View>
          {expanded ? <ChevronUp size={16} color="#9ca3af" /> : <ChevronDown size={16} color="#9ca3af" />}
        </View>

        {expanded && (
          <View style={s.content}>
            <View style={s.grid}>
              {METRICS.map(m => (
                <View key={m.id} style={s.mCard}>
                  <View style={s.mHead}>
                    <View style={[s.mIcon, { backgroundColor: m.bg }]}><m.icon size={12} color={m.color} /></View>
                    <Text style={s.mLbl} numberOfLines={1}>{m.label}</Text>
                  </View>
                  <Text style={s.mVal}>{m.value}</Text>
                  {m.trendVal ? (
                    <View style={s.trend}>
                      {m.trend === 'up' ? <TrendingUp size={10} color="#10b981" /> : <TrendingDown size={10} color="#ef4444" />}
                      <Text style={[s.trendVal, { color: m.trend === 'up' ? '#059669' : '#dc2626' }]}>{m.trendVal}</Text>
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
            <Pressable style={s.footer} onPress={() => router.push('/(screens)/reports')}>
              <Text style={s.footerTxt}>View Detailed Report</Text>
              <ArrowRight size={12} color="#059669" />
            </Pressable>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  container: { paddingHorizontal: 16, marginTop: 16 },
  card: { backgroundColor: Colors.cream, borderRadius: 16, borderWidth: 1, borderColor: Colors.paper, overflow: 'hidden' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12 },
  hLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hIcon: { width: 28, height: 28, borderRadius: 8, backgroundColor: 'rgba(47, 143, 110, 0.1)', alignItems: 'center', justifyContent: 'center' },
  hTitle: { ...Typography.body, fontFamily: 'Inter_600SemiBold' },
  content: { paddingHorizontal: 12, paddingBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  mCard: { width: '48.5%', backgroundColor: Colors.cream, borderRadius: 12, padding: 10, borderWidth: 1, borderColor: Colors.paper },
  mHead: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  mIcon: { width: 24, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  mLbl: { ...Typography.labelMini, flex: 1 },
  mVal: { ...Typography.body, fontFamily: 'Inter_700Bold' },
  trend: { flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 4 },
  trendVal: { ...Typography.labelMini, letterSpacing: 0 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 12, paddingVertical: 8 },
  footerTxt: { ...Typography.labelMini, fontFamily: 'Inter_600SemiBold', color: Colors.mint },
});
