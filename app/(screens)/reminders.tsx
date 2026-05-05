import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Bell, Clock, CheckCircle2, AlertCircle, Calendar } from 'lucide-react-native';
import { useRouter } from 'expo-router';

type ReminderStatus = 'upcoming' | 'completed' | 'overdue';

interface Reminder {
  id: string;
  title: string;
  partyName: string;
  dueDate: string;
  status: ReminderStatus;
  amount?: number;
}

const MOCK_REMINDERS: Reminder[] = [
  { id: '1', title: 'Collect payment', partyName: 'Rahim Store', dueDate: '2026-03-05', status: 'upcoming', amount: 15000 },
  { id: '2', title: 'Pay supplier', partyName: 'Karim Wholesale', dueDate: '2026-03-08', status: 'upcoming', amount: 25000 },
  { id: '3', title: 'Follow up order', partyName: 'Naime Traders', dueDate: '2026-02-25', status: 'overdue', amount: 5000 },
  { id: '4', title: 'Rent payment', partyName: 'Landlord - Mr. Ali', dueDate: '2026-02-28', status: 'overdue', amount: 20000 },
  { id: '5', title: 'Delivery confirmation', partyName: 'Salam Electronics', dueDate: '2026-02-20', status: 'completed', amount: 8000 },
  { id: '6', title: 'Invoice settlement', partyName: 'Jahan Hardware', dueDate: '2026-02-18', status: 'completed', amount: 12000 },
];

const STATUS_CONFIG: Record<ReminderStatus, { color: string; bg: string; borderColor: string; label: string; icon: React.ElementType }> = {
  upcoming: { color: '#0284c7', bg: '#e0f2fe', borderColor: '#bae6fd', label: 'Upcoming', icon: Clock },
  completed: { color: '#059669', bg: '#d1fae5', borderColor: '#a7f3d0', label: 'Completed', icon: CheckCircle2 },
  overdue: { color: '#dc2626', bg: '#fee2e2', borderColor: '#fecaca', label: 'Overdue', icon: AlertCircle },
};

type FilterType = 'all' | 'upcoming' | 'completed';

export default function RemindersScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredReminders = filter === 'all' ? MOCK_REMINDERS : MOCK_REMINDERS.filter((r) => {
    if (filter === 'upcoming') return r.status === 'upcoming' || r.status === 'overdue';
    return r.status === 'completed';
  });

  const upcomingCount = MOCK_REMINDERS.filter((r) => r.status === 'upcoming').length;
  const overdueCount = MOCK_REMINDERS.filter((r) => r.status === 'overdue').length;
  const completedCount = MOCK_REMINDERS.filter((r) => r.status === 'completed').length;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-BD', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const handleAddReminder = () => {
    router.push('/(screens)/add-reminder');
  };

  const FILTER_OPTIONS: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: MOCK_REMINDERS.length },
    { value: 'upcoming', label: 'Upcoming', count: upcomingCount + overdueCount },
    { value: 'completed', label: 'Completed', count: completedCount },
  ];

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Reminders</Text>
        <Pressable onPress={handleAddReminder} style={s.addBtn}>
          <Plus size={20} color="#059669" />
        </Pressable>
      </View>

      {overdueCount > 0 && (
        <View style={s.alertWrap}>
          <View style={s.alertBox}>
            <AlertCircle size={16} color="#ef4444" />
            <Text style={s.alertTxt}>{overdueCount} overdue reminder{overdueCount > 1 ? 's' : ''} need attention</Text>
          </View>
        </View>
      )}

      <View style={s.filtersWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filtersScroll}>
          {FILTER_OPTIONS.map((opt) => (
            <Pressable
              key={opt.value}
              style={[s.filterBtn, filter === opt.value && s.filterBtnActive]}
              onPress={() => setFilter(opt.value)}
            >
              <Text style={[s.filterTxt, filter === opt.value && s.filterTxtActive]}>{opt.label} ({opt.count})</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {filteredReminders.length === 0 ? (
          <View style={s.emptyBox}>
            <Bell size={48} color="#9ca3af" style={{ marginBottom: 12 }} />
            <Text style={s.emptyTxt}>No reminders found</Text>
          </View>
        ) : (
          <View style={s.listWrap}>
            {filteredReminders.map((reminder) => {
              const config = STATUS_CONFIG[reminder.status];
              const StatusIcon = config.icon;
              return (
                <Pressable key={reminder.id} style={[s.remCard, { borderColor: config.borderColor }]}>
                  <View style={[s.iconBox, { backgroundColor: config.bg }]}><StatusIcon size={20} color={config.color} /></View>
                  <View style={s.remInfo}>
                    <View style={s.remHead}>
                      <Text style={s.remTitle} numberOfLines={1}>{reminder.title}</Text>
                      <View style={[s.badge, { backgroundColor: config.bg }]}><Text style={[s.badgeTxt, { color: config.color }]}>{config.label}</Text></View>
                    </View>
                    <Text style={s.remParty}>{reminder.partyName}</Text>
                    <View style={s.remFoot}>
                      <Calendar size={12} color="#9ca3af" />
                      <Text style={[s.remDate, reminder.status === 'overdue' && { color: '#ef4444', fontWeight: '600' }]}>{formatDate(reminder.dueDate)}</Text>
                      {reminder.amount && (
                        <>
                          <Text style={s.dot}>·</Text>
                          <Text style={s.remAmt}>Tk {reminder.amount.toLocaleString('en-BD')}</Text>
                        </>
                      )}
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>

      <Pressable style={[s.fab, { bottom: Math.max(insets.bottom + 16, 24) }]} onPress={handleAddReminder}>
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
  alertWrap: { paddingHorizontal: 16, paddingTop: 12 },
  alertBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fef2f2', borderWidth: 1, borderColor: '#fecaca', borderRadius: 12, padding: 12, gap: 8 },
  alertTxt: { fontSize: 14, fontWeight: '500', color: '#b91c1c' },
  filtersWrap: { marginTop: 12, marginBottom: 4 },
  filtersScroll: { paddingHorizontal: 16, gap: 8 },
  filterBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb' },
  filterBtnActive: { backgroundColor: '#10b981', borderColor: '#10b981' },
  filterTxt: { fontSize: 14, fontWeight: '500', color: '#4b5563' },
  filterTxtActive: { color: '#ffffff' },
  scroll: { padding: 16, paddingBottom: 100 },
  emptyBox: { alignItems: 'center', justifyContent: 'center', paddingVertical: 64 },
  emptyTxt: { fontSize: 14, fontWeight: '500', color: '#6b7280' },
  listWrap: { gap: 10 },
  remCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#ffffff', borderRadius: 16, padding: 16, borderWidth: 1, gap: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  remInfo: { flex: 1 },
  remHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  remTitle: { flex: 1, fontSize: 14, fontWeight: '600', color: '#111827' },
  badge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  badgeTxt: { fontSize: 10, fontWeight: '600' },
  remParty: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  remFoot: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 4 },
  remDate: { fontSize: 12, color: '#9ca3af' },
  dot: { fontSize: 12, color: '#d1d5db', marginHorizontal: 4 },
  remAmt: { fontSize: 12, fontWeight: '600', color: '#374151' },
  fab: { position: 'absolute', right: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
});
