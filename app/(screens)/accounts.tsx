import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Wallet, Building2, Smartphone } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface MockAccount {
  id: string;
  name: string;
  type: 'cash' | 'bank' | 'mobile_wallet';
  balance: number;
  bankName?: string;
  provider?: string;
}

const MOCK_ACCOUNTS: MockAccount[] = [
  { id: '1', name: 'Cash in Hand', type: 'cash', balance: 125000 },
  { id: '2', name: 'Dutch Bangla Bank', type: 'bank', balance: 85000, bankName: 'Dutch Bangla Bank' },
  { id: '3', name: 'bKash', type: 'mobile_wallet', balance: 40000, provider: 'bKash' },
];

const ACCOUNT_CONFIG = {
  cash: { icon: Wallet, color: '#059669', bg: '#ecfdf5', label: 'Cash' },
  bank: { icon: Building2, color: '#0284c7', bg: '#f0f9ff', label: 'Bank' },
  mobile_wallet: { icon: Smartphone, color: '#7c3aed', bg: '#f5f3ff', label: 'Mobile Wallet' },
};

function formatTk(amount: number) {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export default function AccountsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const totalBalance = MOCK_ACCOUNTS.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Cash & Bank</Text>
        <Pressable onPress={() => router.push('/(screens)/add-account')} style={s.addBtn}>
          <Plus size={20} color="#059669" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.balCard}>
          <Text style={s.balLbl}>Total Balance</Text>
          <Text style={s.balVal}>{formatTk(totalBalance)}</Text>
          <Text style={s.balSub}>{MOCK_ACCOUNTS.length} accounts</Text>
        </View>

        <View style={s.listWrap}>
          {MOCK_ACCOUNTS.map((account) => {
            const config = ACCOUNT_CONFIG[account.type];
            const Icon = config.icon;
            return (
              <Pressable key={account.id} style={s.accCard}>
                <View style={[s.iconBox, { backgroundColor: config.bg }]}><Icon size={20} color={config.color} /></View>
                <View style={s.accInfo}>
                  <View style={s.nameRow}>
                    <Text style={s.accName}>{account.name}</Text>
                    <View style={s.badge}><Text style={s.badgeTxt}>{config.label}</Text></View>
                  </View>
                  {(account.bankName || account.provider) && (
                    <Text style={s.accSub}>{account.bankName ?? account.provider}</Text>
                  )}
                </View>
                <Text style={s.accBal}>{formatTk(account.balance)}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <Pressable style={[s.fab, { bottom: Math.max(insets.bottom + 16, 24) }]} onPress={() => router.push('/(screens)/add-account')}>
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
  balCard: { backgroundColor: '#10b981', borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  balLbl: { fontSize: 14, fontWeight: '500', color: '#d1fae5' },
  balVal: { fontSize: 32, fontWeight: '700', color: '#ffffff', marginTop: 4 },
  balSub: { fontSize: 12, color: '#a7f3d0', marginTop: 8 },
  listWrap: { gap: 12 },
  accCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  accInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  accName: { fontSize: 14, fontWeight: '600', color: '#111827' },
  badge: { backgroundColor: '#f3f4f6', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  badgeTxt: { fontSize: 10, color: '#4b5563' },
  accSub: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  accBal: { fontSize: 16, fontWeight: '700', color: '#111827' },
  fab: { position: 'absolute', right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
});
