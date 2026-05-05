import { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Bell, ChevronDown } from 'lucide-react-native';
import { useAppStore } from '../../lib/store';
import type { DashboardStats } from '../../lib/types';
import { useRouter } from 'expo-router';
import { GreetingSection } from '../../components/home/GreetingSection';
import { ShortcutsGrid } from '../../components/home/ShortcutsGrid';
import { DashboardCards } from '../../components/home/DashboardCards';
import { BusinessInsights } from '../../components/home/BusinessInsights';
import { RecentTransactions } from '../../components/home/RecentTransactions';
import { Colors, Typography } from '../../lib/theme';

const MOCK_STATS: DashboardStats = {
  toReceive: 125000,
  toGive: 45000,
  salesThisMonth: 350000,
  purchaseThisMonth: 180000,
  expenseThisMonth: 75000,
  totalBalance: 250000,
};

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const currentBusiness = useAppStore((s) => s.currentBusiness);
  const dashboardStats = useAppStore((s) => s.dashboardStats);
  const setDashboardStats = useAppStore((s) => s.setDashboardStats);
  const unreadCount = useAppStore((s) => s.unreadCount);
  const router = useRouter();

  useEffect(() => {
    if (!dashboardStats) {
      setDashboardStats(MOCK_STATS);
    }
  }, [dashboardStats, setDashboardStats]);

  const businessName = currentBusiness?.name ?? 'My Business';

  return (
    <View style={s.screen}>
      {/* Header */}
      <View style={[s.header, { paddingTop: insets.top + 8 }]}>
        <Pressable style={s.headerLeft}>
          <Text style={s.businessName} numberOfLines={1}>{businessName}</Text>
          <ChevronDown size={16} color={Colors.inkMuted} />
        </Pressable>
        <View style={s.headerRight}>
          <Pressable style={s.iconBtn}>
            <Search size={20} color={Colors.ink} />
          </Pressable>
          <Pressable style={s.iconBtn}>
            <Bell size={20} color={Colors.ink} />
            {unreadCount > 0 ? (
              <View style={s.badge}>
                <Text style={s.badgeText}>{unreadCount > 9 ? '9+' : unreadCount}</Text>
              </View>
            ) : (
              <View style={s.dot} />
            )}
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <GreetingSection />
        <DashboardCards stats={dashboardStats} />
        <ShortcutsGrid />
        <BusinessInsights />
        <RecentTransactions />

        {/* AI Section */}
        <View style={s.aiCardWrap}>
          <View style={s.aiCard}>
            <Text style={s.aiCardTitle}>Ask HelloKhata AI</Text>
            <View style={s.aiChipsScroll}>
              <Pressable style={s.aiChip} onPress={() => router.push('/(screens)/chat')}><Text style={s.aiChipTxt}>Add a sale</Text></Pressable>
              <Pressable style={s.aiChip} onPress={() => router.push('/(screens)/chat')}><Text style={s.aiChipTxt}>Show balance</Text></Pressable>
              <Pressable style={s.aiChip} onPress={() => router.push('/(screens)/chat')}><Text style={s.aiChipTxt}>Who owes me?</Text></Pressable>
            </View>
            <Pressable style={s.aiBtn} onPress={() => router.push('/(screens)/chat')}>
              <Text style={s.aiBtnTxt}>Chat with AI</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Floating Chat Bar */}
      <View style={[s.fabWrap, { bottom: 20 }]}>
        <Pressable style={s.fab} onPress={() => router.push('/(screens)/chat')}>
          <Text style={s.fabTxt}>Type a business command...</Text>
        </Pressable>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: Colors.cream, borderBottomWidth: 1, borderBottomColor: Colors.paper },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 4, flex: 1, marginRight: 16 },
  businessName: { ...Typography.sectionHeader, color: Colors.forest },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  iconBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  badge: { position: 'absolute', top: 2, right: 2, backgroundColor: Colors.rose, minWidth: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: Colors.cream, paddingHorizontal: 3 },
  badgeText: { color: Colors.cream, fontSize: 8, fontWeight: '700', fontFamily: 'Inter_700Bold' },
  dot: { position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.mint, borderWidth: 1.5, borderColor: Colors.cream },
  scroll: { paddingBottom: 32 },
  placeholder: { marginHorizontal: 16, marginTop: 16, padding: 24, borderRadius: 16, backgroundColor: Colors.paper, alignItems: 'center', borderStyle: 'dashed', borderWidth: 2, borderColor: Colors.inkMuted },
  placeholderTitle: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.inkMuted, marginBottom: 4 },
  placeholderDesc: { ...Typography.labelMini, color: Colors.inkMuted, textAlign: 'center' },
  aiCardWrap: { paddingHorizontal: 16, marginTop: 16 },
  aiCard: { backgroundColor: Colors.forest, borderRadius: 16, padding: 16 },
  aiCardTitle: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.cream, marginBottom: 12 },
  aiChipsScroll: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  aiChip: { backgroundColor: 'rgba(250, 247, 240, 0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  aiChipTxt: { ...Typography.labelMini, color: Colors.cream },
  aiBtn: { backgroundColor: Colors.cream, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  aiBtnTxt: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.forest },
  fabWrap: { position: 'absolute', left: 16, right: 16, zIndex: 10 },
  fab: { backgroundColor: Colors.cream, height: 48, borderRadius: 24, paddingHorizontal: 16, justifyContent: 'center', shadowColor: Colors.ink, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5, borderWidth: 1, borderColor: Colors.paper },
  fabTxt: { ...Typography.body, color: Colors.inkMuted },
});
