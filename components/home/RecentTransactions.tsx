import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ShoppingCart, ShoppingBag, ArrowDownLeft, ArrowUpRight, Wallet, PlusCircle, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography } from '../../lib/theme';

const TYPE_ICON: Record<string, any> = {
  sale: ShoppingCart, purchase: ShoppingBag, payment_in: ArrowDownLeft,
  payment_out: ArrowUpRight, expense: Wallet, other_income: PlusCircle,
};

const TYPE_COLOR: Record<string, string> = {
  sale: Colors.mint, purchase: Colors.amber, payment_in: Colors.mint,
  payment_out: Colors.rose, expense: Colors.rose, other_income: Colors.mint,
};

const TYPE_BG: Record<string, string> = {
  sale: 'rgba(47, 143, 110, 0.1)', purchase: 'rgba(232, 163, 61, 0.1)', payment_in: 'rgba(47, 143, 110, 0.1)',
  payment_out: 'rgba(196, 84, 58, 0.1)', expense: 'rgba(196, 84, 58, 0.1)', other_income: 'rgba(47, 143, 110, 0.1)',
};

const MOCK_RECENT = [
  { id: '1', party: 'Rahim Traders', type: 'sale', amount: 5500, time: '2h ago' },
  { id: '2', party: 'ABC Suppliers', type: 'payment_out', amount: 3200, time: '5h ago' },
  { id: '3', party: 'Karim Store', type: 'payment_in', amount: 8000, time: 'Yesterday' },
];

export function RecentTransactions() {
  const router = useRouter();

  return (
    <View style={s.container}>
      <View style={s.card}>
        <View style={s.header}>
          <Text style={s.hTitle}>Recent Activity</Text>
          <Pressable style={s.viewAll} onPress={() => router.push('/(tabs)/transactions')}>
            <Text style={s.vTxt}>View All</Text>
            <ArrowRight size={12} color="#059669" />
          </Pressable>
        </View>

        <View style={s.list}>
          {MOCK_RECENT.map((tx, idx) => {
            const Icon = TYPE_ICON[tx.type] || Wallet;
            const isIncome = ['sale', 'payment_in', 'other_income'].includes(tx.type);
            return (
              <View key={tx.id} style={[s.item, idx === MOCK_RECENT.length - 1 && { borderBottomWidth: 0 }]}>
                <View style={[s.iconBox, { backgroundColor: TYPE_BG[tx.type] }]}><Icon size={16} color={TYPE_COLOR[tx.type]} /></View>
                <View style={s.info}>
                  <Text style={s.party} numberOfLines={1}>{tx.party}</Text>
                  <Text style={[s.type, { color: TYPE_COLOR[tx.type] }]}>{tx.type.replace('_', ' ').toUpperCase()}</Text>
                </View>
                <View style={s.amtBox}>
                  <Text style={[s.amt, { color: isIncome ? '#059669' : '#dc2626' }]}>{isIncome ? '+' : '-'}৳{tx.amount.toLocaleString()}</Text>
                  <Text style={s.time}>{tx.time}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { paddingHorizontal: 16, marginTop: 16 },
  card: { backgroundColor: Colors.cream, borderRadius: 16, borderWidth: 1, borderColor: Colors.paper, overflow: 'hidden' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.paper },
  hTitle: { ...Typography.body, fontFamily: 'Inter_600SemiBold' },
  viewAll: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(47, 143, 110, 0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  vTxt: { ...Typography.labelMini, fontFamily: 'Inter_700Bold', color: Colors.mint },
  list: {},
  item: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: Colors.paper, gap: 12 },
  iconBox: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1 },
  party: { ...Typography.body, fontFamily: 'Inter_600SemiBold' },
  type: { ...Typography.overline, fontSize: 9, marginTop: 2, letterSpacing: 0.5 },
  amtBox: { alignItems: 'flex-end' },
  amt: { ...Typography.body, fontFamily: 'Inter_700Bold' },
  time: { ...Typography.labelMini, marginTop: 2 },
});
