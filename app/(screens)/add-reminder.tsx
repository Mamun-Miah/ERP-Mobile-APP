import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, KeyboardAvoidingView, Platform, Alert, ActionSheetIOS } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Tag, User, Search, Calendar, Clock, AlertCircle, Repeat } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const MOCK_PARTIES = ['Rahim Store', 'Karim Wholesale', 'Naime Traders', 'Salam Electronics', 'Jahan Hardware'];
type Priority = 'low' | 'medium' | 'high';
type RepeatOption = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

const PRIORITY_CONFIG = {
  low: { color: '#0369a1', bg: '#e0f2fe', dot: '#0ea5e9', label: 'Low' },
  medium: { color: '#b45309', bg: '#fef3c7', dot: '#f59e0b', label: 'Medium' },
  high: { color: '#b91c1c', bg: '#fee2e2', dot: '#ef4444', label: 'High' },
};

const REPEAT_LABELS: Record<RepeatOption, string> = {
  none: 'None', daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly'
};

export default function AddReminderScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [selectedParty, setSelectedParty] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [repeat, setRepeat] = useState<RepeatOption>('none');

  const handleSave = () => {
    if (!title.trim()) { Alert.alert('Error', 'Please enter a reminder title'); return; }
    if (!dueDate.trim()) { Alert.alert('Error', 'Please enter a due date'); return; }
    Alert.alert('Success', 'Reminder saved successfully!');
    router.back();
  };

  const selectParty = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions({ options: [...MOCK_PARTIES, 'Cancel'], cancelButtonIndex: MOCK_PARTIES.length }, (idx) => {
        if (idx !== MOCK_PARTIES.length) setSelectedParty(MOCK_PARTIES[idx]);
      });
    } else {
      Alert.alert('Select Party', '', [...MOCK_PARTIES.map(p => ({ text: p, onPress: () => setSelectedParty(p) })), { text: 'Cancel', style: 'cancel' }]);
    }
  };

  const selectRepeat = () => {
    const opts = Object.keys(REPEAT_LABELS) as RepeatOption[];
    const labels = opts.map(o => REPEAT_LABELS[o]);
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions({ options: [...labels, 'Cancel'], cancelButtonIndex: labels.length }, (idx) => {
        if (idx !== labels.length) setRepeat(opts[idx]);
      });
    } else {
      Alert.alert('Select Repeat', '', [...opts.map(o => ({ text: REPEAT_LABELS[o], onPress: () => setRepeat(o) })), { text: 'Cancel', style: 'cancel' }]);
    }
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Add Reminder</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.formGrp}>
          <Text style={s.lbl}>Reminder Title <Text style={s.req}>*</Text></Text>
          <View style={s.inputWrap}>
            <Tag size={16} color="#9ca3af" style={s.iIcon} />
            <TextInput style={s.inputPl} placeholder="e.g., Collect payment" value={title} onChangeText={setTitle} placeholderTextColor="#9ca3af" />
          </View>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Link to Party</Text>
          {selectedParty ? (
            <View style={s.partyBox}>
              <User size={16} color="#059669" />
              <Text style={s.partyTxt}>{selectedParty}</Text>
              <Pressable onPress={() => setSelectedParty('')}><Text style={s.rmvTxt}>Remove</Text></Pressable>
            </View>
          ) : (
            <Pressable style={s.partySelect} onPress={selectParty}>
              <Search size={16} color="#9ca3af" />
              <Text style={s.partySelectTxt}>Search party...</Text>
            </Pressable>
          )}
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Amount <Text style={s.opt}>(optional)</Text></Text>
          <View style={s.inputWrap}>
            <Text style={s.tkPref}>Tk</Text>
            <TextInput style={s.inputPl} placeholder="0" value={amount} onChangeText={setAmount} placeholderTextColor="#9ca3af" keyboardType="numeric" />
          </View>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Due Date <Text style={s.req}>*</Text></Text>
          <View style={s.inputWrap}>
            <Calendar size={16} color="#059669" style={s.iIcon} />
            <TextInput style={s.inputPl} placeholder="YYYY-MM-DD" value={dueDate} onChangeText={setDueDate} placeholderTextColor="#9ca3af" />
          </View>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Time <Text style={s.opt}>(optional)</Text></Text>
          <View style={s.inputWrap}>
            <Clock size={16} color="#9ca3af" style={s.iIcon} />
            <TextInput style={s.inputPl} placeholder="HH:MM" value={time} onChangeText={setTime} placeholderTextColor="#9ca3af" />
          </View>
        </View>

        <View style={s.formGrp}>
          <Text style={s.lbl}>Note <Text style={s.opt}>(optional)</Text></Text>
          <TextInput style={s.textarea} placeholder="Add any additional details..." value={note} onChangeText={setNote} placeholderTextColor="#9ca3af" multiline numberOfLines={3} textAlignVertical="top" />
        </View>

        <View style={s.formGrp}>
          <View style={s.lblRow}><AlertCircle size={14} color="#6b7280" style={{ marginRight: 4 }} /><Text style={s.lblM0}>Priority</Text></View>
          <View style={s.priGrid}>
            {(['low', 'medium', 'high'] as Priority[]).map((p) => {
              const conf = PRIORITY_CONFIG[p];
              const isAct = priority === p;
              return (
                <Pressable key={p} style={[s.priBtn, isAct && { backgroundColor: conf.bg, borderColor: conf.color }]} onPress={() => setPriority(p)}>
                  <View style={[s.priDot, { backgroundColor: conf.dot }]} />
                  <Text style={[s.priTxt, isAct && { color: conf.color }]}>{conf.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={s.formGrp}>
          <View style={s.lblRow}><Repeat size={14} color="#6b7280" style={{ marginRight: 4 }} /><Text style={s.lblM0}>Repeat</Text></View>
          <Pressable style={s.selectBtn} onPress={selectRepeat}>
            <Text style={s.selectTxt}>{REPEAT_LABELS[repeat]}</Text>
          </Pressable>
        </View>

      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable style={s.saveBtn} onPress={handleSave}><Text style={s.saveTxt}>Save Reminder</Text></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 100 },
  formGrp: { marginBottom: 20 },
  lbl: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 6 },
  lblM0: { fontSize: 14, fontWeight: '500', color: '#374151' },
  req: { color: '#ef4444' },
  opt: { color: '#9ca3af', fontWeight: '400' },
  inputWrap: { position: 'relative', justifyContent: 'center' },
  iIcon: { position: 'absolute', left: 12, zIndex: 1 },
  tkPref: { position: 'absolute', left: 12, zIndex: 1, fontSize: 14, fontWeight: '600', color: '#6b7280' },
  inputPl: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 44, paddingLeft: 36, paddingRight: 16, fontSize: 14, color: '#111827' },
  textarea: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, minHeight: 80, padding: 12, fontSize: 14, color: '#111827' },
  partyBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 44, paddingHorizontal: 12, gap: 8 },
  partyTxt: { flex: 1, fontSize: 14, color: '#111827' },
  rmvTxt: { fontSize: 12, fontWeight: '500', color: '#ef4444' },
  partySelect: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 44, paddingHorizontal: 12, gap: 8 },
  partySelectTxt: { fontSize: 14, color: '#9ca3af' },
  lblRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  priGrid: { flexDirection: 'row', gap: 8 },
  priBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 40, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', backgroundColor: '#ffffff', gap: 6 },
  priDot: { width: 8, height: 8, borderRadius: 4 },
  priTxt: { fontSize: 14, fontWeight: '500', color: '#4b5563' },
  selectBtn: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 44, justifyContent: 'center', paddingHorizontal: 16 },
  selectTxt: { fontSize: 14, color: '#111827' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#f3f4f6', padding: 16 },
  saveBtn: { height: 48, backgroundColor: '#059669', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveTxt: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
});
