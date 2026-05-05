import React, { useState, useMemo } from 'react';
import { View, Text, Pressable, StyleSheet, Modal, ScrollView, Animated } from 'react-native';
import { Bell, IndianRupee, Clock, Package, AlertTriangle, Settings, CheckCheck, X, Circle } from 'lucide-react-native';

const MOCK_NOTIFICATIONS = [
  { id: '1', type: 'payment_received', title: 'Payment Received', description: 'Rajesh Kumar paid Tk 15,000 for Invoice #1042', time: '2 min ago', read: false, initials: 'RK' },
  { id: '2', type: 'overdue', title: 'Overdue Payment', description: 'Amit Sharma\'s payment of Tk 8,500 is 5 days overdue', time: '15 min ago', read: false, initials: 'AS' },
  { id: '3', type: 'low_stock', title: 'Low Stock Alert', description: 'Cotton Fabric stock is below threshold', time: '2 hours ago', read: false },
  { id: '4', type: 'system', title: 'System Update', description: 'HelloKhata v2.5 is now available', time: '5 hours ago', read: true },
];

const COLORS: any = {
  payment_received: { bg: '#d1fae5', icon: '#059669', initial: '#10b981' },
  overdue: { bg: '#fee2e2', icon: '#dc2626', initial: '#ef4444' },
  low_stock: { bg: '#fef3c7', icon: '#d97706', initial: '#f59e0b' },
  system: { bg: '#e0f2fe', icon: '#0284c7', initial: '#0ea5e9' },
};

const ICON_MAP: any = {
  payment_received: IndianRupee, overdue: AlertTriangle, low_stock: Package, system: Settings,
};

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function NotificationPanel({ visible, onClose }: Props) {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={s.overlay}>
        <Pressable style={s.dismiss} onPress={onClose} />
        <View style={s.panel}>
          <View style={s.header}>
            <View style={s.hLeft}>
              <Bell size={20} color="#10b981" />
              <Text style={s.hTitle}>Notifications</Text>
              {unreadCount > 0 && (
                <View style={s.unreadBadge}><Text style={s.unreadTxt}>{unreadCount}</Text></View>
              )}
            </View>
            <Pressable onPress={handleMarkAllRead} style={s.markBtn}>
              <CheckCheck size={16} color="#059669" style={{ marginRight: 4 }} />
              <Text style={s.markTxt}>Mark read</Text>
            </Pressable>
          </View>

          <View style={s.tabs}>
            {['all', 'payments', 'reminders', 'system'].map(tab => (
              <Pressable key={tab} onPress={() => setActiveTab(tab)} style={[s.tab, activeTab === tab && s.tabActive]}>
                <Text style={[s.tabTxt, activeTab === tab && s.tabTxtActive]}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</Text>
              </Pressable>
            ))}
          </View>

          <ScrollView style={s.list} showsVerticalScrollIndicator={false}>
            {notifications.map(n => {
              const colors = COLORS[n.type] || COLORS.system;
              const Icon = ICON_MAP[n.type] || Settings;
              return (
                <Pressable key={n.id} style={[s.item, !n.read && s.itemUnread]}>
                  <View style={[s.avatar, { backgroundColor: colors.initial }]}>
                    {n.initials ? <Text style={s.initials}>{n.initials}</Text> : <Icon size={16} color="#fff" />}
                  </View>
                  <View style={s.itemBody}>
                    <View style={s.itemHead}>
                      <Text style={[s.itemTitle, !n.read && s.bold]}>{n.title}</Text>
                      {!n.read && <Circle size={8} color="#10b981" fill="#10b981" />}
                    </View>
                    <Text style={s.itemDesc} numberOfLines={2}>{n.description}</Text>
                    <Text style={s.itemTime}>{n.time}</Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          <Pressable style={s.closeBtn} onPress={onClose}><Text style={s.closeBtnTxt}>Close</Text></Pressable>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  dismiss: { flex: 1 },
  panel: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, height: '80%', paddingBottom: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  hLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  unreadBadge: { backgroundColor: '#10b981', paddingHorizontal: 6, borderRadius: 10, minWidth: 20, alignItems: 'center' },
  unreadTxt: { color: '#ffffff', fontSize: 10, fontWeight: '700' },
  markBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0fdf4', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  markTxt: { color: '#059669', fontSize: 12, fontWeight: '600' },
  tabs: { flexDirection: 'row', padding: 12, gap: 8 },
  tab: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: '#f3f4f6' },
  tabActive: { backgroundColor: '#d1fae5' },
  tabTxt: { fontSize: 12, color: '#6b7280', fontWeight: '500' },
  tabTxtActive: { color: '#047857', fontWeight: '700' },
  list: { flex: 1 },
  item: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  itemUnread: { backgroundColor: '#f9fdfb' },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  initials: { color: '#fff', fontSize: 12, fontWeight: '700' },
  itemBody: { flex: 1 },
  itemHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  itemTitle: { fontSize: 14, color: '#111827' },
  bold: { fontWeight: '700' },
  itemDesc: { fontSize: 12, color: '#6b7280', lineHeight: 18 },
  itemTime: { fontSize: 10, color: '#9ca3af', marginTop: 4 },
  closeBtn: { margin: 16, height: 48, borderRadius: 12, backgroundColor: '#f3f4f6', alignItems: 'center', justifyContent: 'center' },
  closeBtnTxt: { fontSize: 16, fontWeight: '700', color: '#111827' },
});
