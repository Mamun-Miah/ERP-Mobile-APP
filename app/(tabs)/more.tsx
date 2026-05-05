import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Building2, Landmark, Users, FolderTree, BarChart3, Upload, Download,
  Settings, FileText, Printer, Crown, Bell, Send, HelpCircle, Info,
  LogOut, ChevronRight, Pencil, ShoppingCart, Package, ArrowLeftRight, Database
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { Colors, Typography } from '../../lib/theme';

interface MenuItem {
  icon: React.ElementType;
  label: string;
  screen?: string;
  badge?: string;
  badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
  isDestructive?: boolean;
  action?: () => void;
  iconBg?: string;
  iconColor?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

export default function MoreScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const currentUser = useAppStore((s) => s.currentUser);
  const currentBusiness = useAppStore((s) => s.currentBusiness);
  const logout = useAppStore((s) => s.logout);

  const userName = currentUser?.name ?? 'Mamun Hossain';
  const userPhone = currentUser?.phone ?? '+880 1712-345678';
  const businessName = currentBusiness?.name ?? 'Mamun General Store';
  const reminderCount = 3;

  const getInitials = (name: string) => name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  const handleLogout = () => {
    Alert.alert(
      'Log Out?',
      'Are you sure you want to log out of HelloKhata?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Log Out', 
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/');
          }
        }
      ]
    );
  };

  const sections: MenuSection[] = [
    {
      title: 'Business',
      items: [
        { icon: Building2, label: 'Business Profile', screen: 'edit-profile', iconBg: 'rgba(15, 61, 46, 0.1)', iconColor: Colors.forest },
        { icon: Landmark, label: 'Cash & Bank Accounts', screen: 'accounts', iconBg: 'rgba(47, 143, 110, 0.1)', iconColor: Colors.mint },
        { icon: Users, label: 'Manage Staff', screen: 'staff', iconBg: 'rgba(15, 61, 46, 0.1)', iconColor: Colors.forest },
        { icon: FolderTree, label: 'Manage Categories', screen: 'category-management', iconBg: 'rgba(232, 163, 61, 0.1)', iconColor: Colors.amber },
      ],
    },
    {
      title: 'Records',
      items: [
        { icon: BarChart3, label: 'View Reports', screen: 'reports', iconBg: 'rgba(47, 143, 110, 0.1)', iconColor: Colors.mint },
        { icon: Upload, label: 'Import Data', screen: 'import-data', iconBg: 'rgba(15, 61, 46, 0.1)', iconColor: Colors.forest },
        { icon: Download, label: 'Export Data', screen: 'export-data', iconBg: 'rgba(15, 61, 46, 0.1)', iconColor: Colors.forest },
        { icon: Database, label: 'Data Backup', screen: 'data-backup', iconBg: 'rgba(196, 84, 58, 0.1)', iconColor: Colors.rose },
      ],
    },
    {
      title: 'Settings',
      items: [
        { icon: Settings, label: 'App Settings', screen: 'settings', iconBg: Colors.paper, iconColor: Colors.inkMuted },
        { icon: FileText, label: 'Transaction Settings', screen: 'settings', iconBg: Colors.paper, iconColor: Colors.inkMuted },
        { icon: Printer, label: 'Invoice Print Settings', screen: 'settings', iconBg: Colors.paper, iconColor: Colors.inkMuted },
      ],
    },
    {
      title: 'Subscription',
      items: [
        { icon: Crown, label: 'Subscription Plan', screen: 'subscription', badge: 'Free', iconBg: 'rgba(232, 163, 61, 0.1)', iconColor: Colors.amber },
      ],
    },
    {
      title: 'Other',
      items: [
        { icon: Bell, label: 'Reminders', screen: 'reminders', badge: String(reminderCount), iconBg: 'rgba(196, 84, 58, 0.1)', iconColor: Colors.rose },
        { icon: Send, label: 'Greeting Cards', screen: 'greeting-cards', iconBg: 'rgba(47, 143, 110, 0.1)', iconColor: Colors.mint },
        { icon: HelpCircle, label: 'Help & Support', screen: 'help-support', iconBg: 'rgba(15, 61, 46, 0.1)', iconColor: Colors.forest },
        { icon: Info, label: 'About', screen: 'about', iconBg: 'rgba(15, 61, 46, 0.1)', iconColor: Colors.forest },
        { icon: LogOut, label: 'Log Out', isDestructive: true, action: handleLogout, iconBg: 'rgba(196, 84, 58, 0.1)', iconColor: Colors.rose },
      ],
    },
  ];

  const handleItemTap = (item: MenuItem) => {
    if (item.action) {
      item.action();
      return;
    }
    if (item.screen) {
      router.push(`/(screens)/${item.screen}` as any);
    }
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Text style={s.headerTitle}>More</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.profileCard}>
          <View style={s.avatarBox}><Text style={s.avatarTxt}>{getInitials(userName)}</Text></View>
          <View style={s.profileInfo}>
            <Text style={s.pName}>{userName}</Text>
            <Text style={s.pPhone}>{userPhone}</Text>
            <View style={s.pBusRow}><Building2 size={12} color="#a7f3d0" /><Text style={s.pBus}>{businessName}</Text></View>
          </View>
          <Pressable style={s.editBtn} onPress={() => router.push('/(screens)/edit-profile')}>
            <Pencil size={12} color="#ffffff" /><Text style={s.editBtnTxt}>Edit</Text>
          </Pressable>
        </View>

        <View style={s.statsGrid}>
          <Pressable style={s.statCard} onPress={() => router.push('/(tabs)/transactions')}>
            <ArrowLeftRight size={16} color="#059669" />
            <Text style={s.statVal}>248</Text>
            <Text style={s.statLbl}>Transactions</Text>
          </Pressable>
          <Pressable style={s.statCard} onPress={() => router.push('/(tabs)/parties')}>
            <Users size={16} color="#7c3aed" />
            <Text style={s.statVal}>8</Text>
            <Text style={s.statLbl}>Parties</Text>
          </Pressable>
          <Pressable style={s.statCard} onPress={() => router.push('/(tabs)/inventory')}>
            <Package size={16} color="#d97706" />
            <Text style={s.statVal}>10</Text>
            <Text style={s.statLbl}>Items</Text>
          </Pressable>
        </View>

        {sections.map((section, sIdx) => (
          <View key={sIdx} style={s.section}>
            <Text style={s.secTitle}>{section.title}</Text>
            <View style={s.secCard}>
              {section.items.map((item, iIdx) => {
                const Icon = item.icon;
                return (
                  <View key={iIdx}>
                    <Pressable style={s.menuItem} onPress={() => handleItemTap(item)}>
                      <View style={[s.mIconBox, { backgroundColor: item.iconBg }]}>
                        <Icon size={18} color={item.iconColor} />
                      </View>
                      <Text style={[s.mLabel, item.isDestructive && { color: Colors.rose }]}>{item.label}</Text>
                      {item.badge && (
                        <View style={[s.mBadge, item.label === 'Reminders' ? { backgroundColor: Colors.rose } : { backgroundColor: Colors.paper }]}>
                          <Text style={[s.mBadgeTxt, item.label === 'Reminders' && { color: Colors.cream }]}>{item.badge}</Text>
                        </View>
                      )}
                      <ChevronRight size={16} color="#d1d5db" />
                    </Pressable>
                    {iIdx < section.items.length - 1 && <View style={s.divider} />}
                  </View>
                );
              })}
            </View>
          </View>
        ))}

        <View style={s.footer}>
          <Text style={s.vTxt}>HelloKhata v1.0.0</Text>
          <Text style={s.mTxt}>Made with ❤️ in Bangladesh</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: { paddingHorizontal: 16, paddingBottom: 12, backgroundColor: Colors.cream, borderBottomWidth: 1, borderBottomColor: Colors.paper },
  headerTitle: { ...Typography.sectionHeader },
  scroll: { paddingBottom: 100 },
  profileCard: { margin: 16, backgroundColor: Colors.forest, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center' },
  avatarBox: { width: 64, height: 64, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', marginRight: 16 },
  avatarTxt: { ...Typography.hero, fontSize: 20, color: Colors.cream },
  profileInfo: { flex: 1 },
  pName: { ...Typography.body, fontFamily: 'Inter_700Bold', color: Colors.cream },
  pPhone: { ...Typography.labelMini, color: 'rgba(250, 247, 240, 0.7)', marginTop: 2 },
  pBusRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  pBus: { ...Typography.labelMini, fontSize: 10, color: 'rgba(250, 247, 240, 0.7)' },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  editBtnTxt: { ...Typography.labelMini, fontSize: 10, fontFamily: 'Inter_600SemiBold', color: Colors.cream },
  statsGrid: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginBottom: 16 },
  statCard: { flex: 1, backgroundColor: Colors.cream, borderRadius: 12, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: Colors.paper, shadowColor: Colors.ink, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  statVal: { ...Typography.body, fontFamily: 'Inter_700Bold', color: Colors.ink, marginTop: 4 },
  statLbl: { ...Typography.labelMini, fontSize: 9, color: Colors.inkMuted, marginTop: 2 },
  section: { marginBottom: 16 },
  secTitle: { ...Typography.overline, fontSize: 10, paddingHorizontal: 16, marginBottom: 8, letterSpacing: 1 },
  secCard: { backgroundColor: Colors.cream, borderTopWidth: 1, borderBottomWidth: 1, borderColor: Colors.paper },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  mIconBox: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  mLabel: { flex: 1, ...Typography.body, fontFamily: 'Inter_500Medium' },
  mBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, marginRight: 8 },
  mBadgeTxt: { ...Typography.labelMini, fontSize: 9, fontFamily: 'Inter_700Bold' },
  divider: { height: 1, backgroundColor: Colors.paper, marginLeft: 64 },
  footer: { alignItems: 'center', paddingVertical: 24 },
  vTxt: { ...Typography.labelMini, color: Colors.inkMuted },
  mTxt: { ...Typography.labelMini, fontSize: 9, color: Colors.inkMuted, marginTop: 4 },
});
