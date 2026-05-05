import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Mic, Send, Check, CheckCheck, Receipt, Plus, MessageSquare, Trash2, Wallet, ShoppingCart, BarChart3, Users, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import type { ChatMessage } from '../../lib/types';

const QUICK_ACTIONS = [
  { id: 'balance', label: 'Show balance', icon: Wallet, color: '#f0fdf4', text: '#166534', border: '#bbf7d0' },
  { id: 'add-sale', label: 'Add sale', icon: ShoppingCart, color: '#f0f9ff', text: '#0369a1', border: '#bae6fd' },
  { id: 'summary', label: "Today's summary", icon: BarChart3, color: '#fffbeb', text: '#92400e', border: '#fef3c7' },
  { id: 'who-owes', label: 'Who owes me?', icon: Users, color: '#f5f3ff', text: '#5b21b6', border: '#ddd6fe' },
];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const chatMessages = useAppStore((s) => s.chatMessages);
  const addChatMessage = useAppStore((s) => s.addChatMessage);
  const isChatLoading = useAppStore((s) => s.isChatLoading);
  const setChatLoading = useAppStore((s) => s.setChatLoading);
  const clearChat = useAppStore((s) => s.clearChat);

  const [input, setInput] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [chatMessages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isChatLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: text.trim(),
      isConfirmed: false,
      timestamp: new Date(),
    };
    addChatMessage(userMsg);
    setInput('');
    setChatLoading(true);

    try {
      // Mock AI Response for now as we don't have the backend endpoint here
      setTimeout(() => {
        const aiMsg: ChatMessage = {
          id: `msg-${Date.now()}-ai`,
          role: 'assistant',
          content: "I've processed your request. Is there anything else you'd like to do?",
          timestamp: new Date(),
          isConfirmed: false,
        };
        addChatMessage(aiMsg);
        setChatLoading(false);
      }, 1500);
    } catch (err) {
      setChatLoading(false);
      Alert.alert('Error', 'Failed to get response');
    }
  };

  const handleConfirm = (msgId: string) => {
    Alert.alert('Success', 'Transaction confirmed!');
  };

  const handleQuickAction = (id: string) => {
    const action = QUICK_ACTIONS.find(a => a.id === id);
    if (action) sendMessage(action.label);
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}><ArrowLeft size={20} color="#111827" /></Pressable>
        <View style={s.headerInfo}>
          <Text style={s.hTitle}>HelloKhata AI</Text>
          <View style={s.hStatus}><View style={s.hDot} /><Text style={s.hStatusTxt}>Online</Text></View>
        </View>
        <Pressable style={s.hIcon} onPress={() => Alert.alert('History', 'History coming soon')}><MessageSquare size={18} color="#6b7280" /></Pressable>
        <Pressable style={s.hIcon} onPress={() => clearChat()}><Trash2 size={18} color="#6b7280" /></Pressable>
      </View>

      <View style={s.quickBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.quickScroll}>
          {QUICK_ACTIONS.map(action => (
            <Pressable
              key={action.id}
              style={[s.qChip, { backgroundColor: action.color, borderColor: action.border }]}
              onPress={() => handleQuickAction(action.id)}
            >
              <action.icon size={12} color={action.text} style={{ marginRight: 6 }} />
              <Text style={[s.qTxt, { color: action.text }]}>{action.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView ref={scrollRef} contentContainerStyle={s.msgScroll} showsVerticalScrollIndicator={false}>
        {chatMessages.length === 0 && (
          <View style={s.empty}>
            <View style={s.emptyIcon}><Text style={s.emptyIconTxt}>HK</Text></View>
            <Text style={s.emptyTitle}>HelloKhata AI</Text>
            <Text style={s.emptySub}>Your smart business assistant</Text>
          </View>
        )}

        {chatMessages.map((msg, idx) => (
          <View key={msg.id} style={[s.msgRow, msg.role === 'user' ? s.msgRowUser : s.msgRowAi]}>
            {msg.role === 'assistant' && <View style={s.aiAvatar}><Text style={s.aiAvatarTxt}>HK</Text></View>}
            <View style={[s.msgBubble, msg.role === 'user' ? s.bubbleUser : s.bubbleAi]}>
              <Text style={[s.msgTxt, msg.role === 'user' ? s.txtUser : s.txtAi]}>{msg.content}</Text>
              <View style={s.msgMeta}>
                <Text style={[s.msgTime, msg.role === 'user' && { color: 'rgba(255,255,255,0.7)' }]}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
                {msg.role === 'user' && <CheckCheck size={10} color="rgba(255,255,255,0.7)" style={{ marginLeft: 4 }} />}
              </View>
            </View>
          </View>
        ))}

        {isChatLoading && (
          <View style={s.msgRowAi}>
            <View style={s.aiAvatar}><Text style={s.aiAvatarTxt}>HK</Text></View>
            <View style={[s.msgBubble, s.bubbleAi]}>
              <ActivityIndicator size="small" color="#10b981" />
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[s.composer, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <Pressable style={s.compIcon}><Mic size={20} color="#6b7280" /></Pressable>
        <TextInput
          style={s.compInput}
          value={input}
          onChangeText={setInput}
          placeholder="Type a business command..."
          placeholderTextColor="#9ca3af"
        />
        <Pressable
          style={[s.sendBtn, !input.trim() && s.sendBtnOff]}
          onPress={() => sendMessage(input)}
          disabled={!input.trim() || isChatLoading}
        >
          <Send size={18} color="#ffffff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerInfo: { flex: 1 },
  hTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  hStatus: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  hDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10b981', marginRight: 4 },
  hStatusTxt: { fontSize: 10, fontWeight: '600', color: '#059669' },
  hIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  quickBar: { borderBottomWidth: 1, borderBottomColor: '#f3f4f6', backgroundColor: '#f9fafb' },
  quickScroll: { padding: 8, gap: 8 },
  qChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  qTxt: { fontSize: 11, fontWeight: '600' },
  msgScroll: { padding: 16, gap: 16 },
  empty: { alignItems: 'center', marginTop: 40, gap: 12 },
  emptyIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#d1fae5', alignItems: 'center', justifyContent: 'center' },
  emptyIconTxt: { fontSize: 20, fontWeight: '700', color: '#047857' },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  emptySub: { fontSize: 13, color: '#6b7280' },
  msgRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 12 },
  msgRowUser: { justifyContent: 'flex-end' },
  msgRowAi: { justifyContent: 'flex-start' },
  aiAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#059669', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  aiAvatarTxt: { color: '#ffffff', fontSize: 10, fontWeight: '700' },
  msgBubble: { maxWidth: '80%', padding: 12, borderRadius: 16 },
  bubbleUser: { backgroundColor: '#059669', borderBottomRightRadius: 4 },
  bubbleAi: { backgroundColor: '#f3f4f6', borderBottomLeftRadius: 4 },
  msgTxt: { fontSize: 14, lineHeight: 20 },
  txtUser: { color: '#ffffff' },
  txtAi: { color: '#111827' },
  msgMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 4 },
  msgTime: { fontSize: 9, color: '#9ca3af' },
  composer: { flexDirection: 'row', alignItems: 'center', padding: 12, borderTopWidth: 1, borderTopColor: '#f3f4f6', gap: 8 },
  compIcon: { padding: 4 },
  compInput: { flex: 1, height: 40, backgroundColor: '#f9fafb', borderRadius: 20, paddingHorizontal: 16, fontSize: 14, color: '#111827' },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#059669', alignItems: 'center', justifyContent: 'center' },
  sendBtnOff: { opacity: 0.5 },
});
