import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, TextInput, Alert, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Phone, MessageCircle, ArrowDownLeft, ArrowUpRight, ShoppingCart, FileText, Edit, Bell, StickyNote, TrendingUp, CheckCircle2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { formatAmount, TRANSACTION_TYPE_LABELS, TRANSACTION_TYPE_COLORS } from '../../lib/constants';

const MOCK_PARTY = {
  id: 'p-1',
  name: 'Rahim Store',
  phone: '+880 1712-345678',
  type: 'customer',
  balance: 200000,
  direction: 'to_receive' as const,
  address: 'Dhaka, Bangladesh',
  email: 'rahim@example.com',
  whatsappNumber: '+8801712345678',
};

const MOCK_TXNS = [
  { id: 't1', type: 'sale' as const, date: '04 Mar 2025', amount: 500000, balance: 200000, description: 'Invoice #1042' },
  { id: 't2', type: 'payment_in' as const, date: '03 Mar 2025', amount: 150000, balance: 350000, description: 'Cash payment' },
  { id: 't3', type: 'sale' as const, date: '28 Feb 2025', amount: 80000, balance: 500000, description: 'Invoice #1038' },
];

export default function PartyProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const party = MOCK_PARTY;

  const [activeTab, setActiveTab] = useState<'overview' | 'transactions'>('overview');
  const [notes, setNotes] = useState('Prefers bKash payments. Usually pays within 2 weeks.');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesInput, setNotesInput] = useState(notes);

  const handleSendReminder = () => {
    Alert.alert(
      'Send Payment Reminder',
      `Send a reminder to ${party.name} for the outstanding balance of ${formatAmount(party.balance)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Reminder', onPress: () => Alert.alert('Success', 'Reminder sent via SMS') }
      ]
    );
  };

  const handleSaveNotes = () => {
    setNotes(notesInput);
    setIsEditingNotes(false);
  };

  const partyInitials = party.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>{party.name}</Text>
        <Pressable onPress={() => router.push('/(screens)/add-party')} style={s.headerBtn}>
          <Edit size={20} color="#6b7280" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile Header Gradient Card */}
        <View style={s.gradientCard}>
          <View style={s.avatarCircle}><Text style={s.avatarTxt}>{partyInitials}</Text></View>
          <Text style={s.partyNameCard}>{party.name}</Text>
          <Text style={s.partyPhoneCard}>{party.phone}</Text>
          <View style={s.badge}><Text style={s.badgeTxt}>{party.type}</Text></View>
          <View style={s.balanceWrap}>
            <Text style={s.balLabel}>{party.direction === 'to_receive' ? 'Owes You' : 'You Owe'}</Text>
            <Text style={s.balVal}>{formatAmount(party.balance)}</Text>
            <Text style={s.balSub}>{party.direction === 'to_receive' ? 'Outstanding receivable' : 'Outstanding payable'}</Text>
          </View>
        </View>

        {/* Quick Actions (Horizontal Scroll) */}
        <View style={s.actionsWrap}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.actionsScroll}>
            <Pressable style={s.actionBtn} onPress={() => Linking.openURL(`tel:${party.phone}`)}>
              <Phone size={14} color="#374151" /><Text style={s.actionTxt}>Call</Text>
            </Pressable>
            <Pressable style={s.actionBtn} onPress={() => Linking.openURL(`whatsapp://send?phone=${party.whatsappNumber}`)}>
              <MessageCircle size={14} color="#374151" /><Text style={s.actionTxt}>WhatsApp</Text>
            </Pressable>
            <Pressable style={[s.actionBtn, { borderColor: '#fde68a' }]} onPress={handleSendReminder}>
              <Bell size={14} color="#d97706" /><Text style={[s.actionTxt, { color: '#d97706' }]}>Remind</Text>
            </Pressable>
            <Pressable style={[s.actionBtn, { borderColor: '#a7f3d0' }]} onPress={() => router.push('/(screens)/payment-in')}>
              <ArrowDownLeft size={14} color="#059669" /><Text style={[s.actionTxt, { color: '#059669' }]}>Payment In</Text>
            </Pressable>
            <Pressable style={[s.actionBtn, { borderColor: '#a7f3d0' }]} onPress={() => router.push('/(screens)/add-sale')}>
              <ShoppingCart size={14} color="#059669" /><Text style={[s.actionTxt, { color: '#059669' }]}>Sale</Text>
            </Pressable>
          </ScrollView>
        </View>

        {/* Tabs */}
        <View style={s.tabsWrap}>
          <View style={s.tabsRow}>
            <Pressable onPress={() => setActiveTab('overview')} style={[s.tabBtn, activeTab === 'overview' && s.tabBtnActive]}>
              <Text style={[s.tabTxt, activeTab === 'overview' && s.tabTxtActive]}>Overview</Text>
            </Pressable>
            <Pressable onPress={() => setActiveTab('transactions')} style={[s.tabBtn, activeTab === 'transactions' && s.tabBtnActive]}>
              <Text style={[s.tabTxt, activeTab === 'transactions' && s.tabTxtActive]}>Transactions</Text>
            </Pressable>
          </View>
        </View>

        {activeTab === 'overview' ? (
          <View style={s.tabContent}>
            <View style={s.card}>
              <Text style={s.cardTitle}>Balance Trend</Text>
              <View style={s.chartPlaceholder}>
                <TrendingUp size={24} color="#10b981" />
                <Text style={s.chartPlaceholderTxt}>Balance trend chart will appear here</Text>
              </View>
            </View>

            <View style={s.card}>
              <Text style={s.cardTitle}>Contact</Text>
              <Pressable style={s.contactRow} onPress={() => Linking.openURL(`tel:${party.phone}`)}>
                <View style={[s.cIcon, { backgroundColor: '#ecfdf5' }]}><Phone size={16} color="#059669" /></View>
                <View><Text style={s.cName}>{party.phone}</Text><Text style={s.cSub}>Tap to call</Text></View>
              </Pressable>
              <Pressable style={s.contactRow} onPress={() => Linking.openURL(`whatsapp://send?phone=${party.whatsappNumber}`)}>
                <View style={[s.cIcon, { backgroundColor: '#f0fdf4' }]}><MessageCircle size={16} color="#16a34a" /></View>
                <View><Text style={s.cName}>WhatsApp</Text><Text style={s.cSub}>Send a message</Text></View>
              </Pressable>
              <View style={s.contactRow}>
                <View style={[s.cIcon, { backgroundColor: '#f3f4f6' }]}><FileText size={16} color="#6b7280" /></View>
                <View><Text style={s.cName}>{party.email}</Text><Text style={s.cSub}>Email</Text></View>
              </View>
            </View>

            <View style={s.card}>
              <View style={s.notesHeader}>
                <View style={s.notesTitleRow}><StickyNote size={16} color="#f59e0b" /><Text style={s.cardTitle}>Notes</Text></View>
                {!isEditingNotes && <Pressable onPress={() => { setNotesInput(notes); setIsEditingNotes(true); }}><Text style={s.editBtnTxt}>Edit</Text></Pressable>}
              </View>
              {isEditingNotes ? (
                <View>
                  <TextInput style={s.notesInput} value={notesInput} onChangeText={setNotesInput} multiline />
                  <View style={s.notesActions}>
                    <Pressable style={s.nBtnOut} onPress={() => setIsEditingNotes(false)}><Text style={s.nBtnTxtOut}>Cancel</Text></Pressable>
                    <Pressable style={s.nBtn} onPress={handleSaveNotes}><Text style={s.nBtnTxt}>Save</Text></Pressable>
                  </View>
                </View>
              ) : (
                <Text style={notes ? s.notesDisplay : s.notesEmpty}>{notes || '+ Add a note...'}</Text>
              )}
            </View>
          </View>
        ) : (
          <View style={s.tabContent}>
            <View style={s.card}>
              {MOCK_TXNS.map((txn, i) => {
                const isPositive = ['sale', 'payment_in'].includes(txn.type);
                return (
                  <View key={txn.id}>
                    <Pressable style={s.txnRow} onPress={() => router.push('/(screens)/transaction-detail')}>
                      <View style={s.txnLeft}>
                        <View style={[s.txnIconBox, isPositive ? { backgroundColor: '#ecfdf5' } : { backgroundColor: '#fef2f2' }]}>
                          {isPositive ? <ArrowDownLeft size={16} color="#059669" /> : <ArrowUpRight size={16} color="#ef4444" />}
                        </View>
                        <View>
                          <Text style={s.txnType}>{TRANSACTION_TYPE_LABELS[txn.type]}</Text>
                          <Text style={s.txnDesc}>{txn.description}</Text>
                          <Text style={s.txnDate}>{txn.date}</Text>
                        </View>
                      </View>
                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={[s.txnAmt, { color: isPositive ? '#059669' : '#ef4444' }]}>{isPositive ? '+' : '-'}{formatAmount(txn.amount)}</Text>
                        <Text style={s.txnBal}>Bal: {formatAmount(txn.balance)}</Text>
                      </View>
                    </Pressable>
                    {i < MOCK_TXNS.length - 1 && <View style={s.divider} />}
                  </View>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  headerBtn: { padding: 4 },
  scroll: { padding: 16, paddingBottom: 100 },
  gradientCard: { backgroundColor: '#059669', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 16 },
  avatarCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', marginBottom: 12 },
  avatarTxt: { fontSize: 20, fontWeight: '700', color: '#ffffff' },
  partyNameCard: { fontSize: 18, fontWeight: '700', color: '#ffffff' },
  partyPhoneCard: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  badge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginTop: 8 },
  badgeTxt: { fontSize: 12, color: '#ffffff', textTransform: 'capitalize' },
  balanceWrap: { marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.2)', width: '100%', alignItems: 'center' },
  balLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)' },
  balVal: { fontSize: 28, fontWeight: '700', color: '#ffffff', marginTop: 4 },
  balSub: { fontSize: 10, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
  actionsWrap: { marginBottom: 16 },
  actionsScroll: { gap: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#ffffff' },
  actionTxt: { fontSize: 12, fontWeight: '500', color: '#374151' },
  tabsWrap: { marginBottom: 16 },
  tabsRow: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', padding: 4 },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  tabBtnActive: { backgroundColor: '#ecfdf5' },
  tabTxt: { fontSize: 12, fontWeight: '500', color: '#6b7280' },
  tabTxtActive: { color: '#047857', fontWeight: '600' },
  tabContent: { paddingBottom: 24 },
  card: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 16, marginBottom: 16 },
  cardTitle: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 12 },
  chartPlaceholder: { height: 100, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb', borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', borderStyle: 'dashed' },
  chartPlaceholderTxt: { fontSize: 12, color: '#9ca3af', marginTop: 8 },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  cIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  cName: { fontSize: 14, fontWeight: '500', color: '#111827' },
  cSub: { fontSize: 10, color: '#6b7280' },
  notesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  notesTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  editBtnTxt: { fontSize: 12, color: '#059669', fontWeight: '500' },
  notesDisplay: { fontSize: 14, color: '#6b7280', lineHeight: 20 },
  notesEmpty: { fontSize: 14, color: '#9ca3af', fontStyle: 'italic' },
  notesInput: { backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 8, minHeight: 60, fontSize: 14, textAlignVertical: 'top' },
  notesActions: { flexDirection: 'row', gap: 8, marginTop: 8 },
  nBtnOut: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#e5e7eb' },
  nBtnTxtOut: { fontSize: 12, color: '#374151' },
  nBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, backgroundColor: '#059669' },
  nBtnTxt: { fontSize: 12, color: '#ffffff' },
  txnRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  txnLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  txnIconBox: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  txnType: { fontSize: 14, fontWeight: '500', color: '#111827' },
  txnDesc: { fontSize: 10, color: '#6b7280' },
  txnDate: { fontSize: 9, color: '#9ca3af' },
  txnAmt: { fontSize: 14, fontWeight: '600' },
  txnBal: { fontSize: 10, color: '#6b7280', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#f3f4f6', marginVertical: 4 },
});
