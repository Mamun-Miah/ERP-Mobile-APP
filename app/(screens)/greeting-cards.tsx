import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Modal, Dimensions, Linking, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Send, X, ChevronDown } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface GreetingCard {
  id: string;
  title: string;
  occasion: string;
  category: 'thank-you' | 'payment-reminder' | 'festival' | 'business';
  gradient: string[];
  emoji: string;
  message: string;
}

const GREETING_CARDS: GreetingCard[] = [
  { id: '1', title: 'Thank You for Payment', occasion: 'Thank You', category: 'thank-you', gradient: ['#34d399', '#14b8a6'], emoji: '🙏', message: 'Thank you for your payment of Tk {amount}. We appreciate your promptness!' },
  { id: '2', title: 'Payment Reminder', occasion: 'Payment Reminder', category: 'payment-reminder', gradient: ['#fbbf24', '#f97316'], emoji: '⏰', message: 'Dear {party_name}, this is a friendly reminder that Tk {amount} is due on {date}. Please arrange payment at your earliest convenience.' },
  { id: '3', title: 'Eid Mubarak', occasion: 'Festival', category: 'festival', gradient: ['#c084fc', '#6366f1'], emoji: '🌙', message: 'Eid Mubarak! Wishing you and your family joy, peace, and prosperity. 🌟' },
  { id: '4', title: 'Welcome New Customer', occasion: 'Business', category: 'business', gradient: ['#38bdf8', '#3b82f6'], emoji: '🌟', message: 'Welcome to {business_name}, {party_name}! We are delighted to have you as our customer.' },
];

type CategoryFilter = 'all' | 'thank-you' | 'payment-reminder' | 'festival' | 'business';

const CAT_FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'thank-you', label: 'Thank You' },
  { value: 'payment-reminder', label: 'Reminders' },
  { value: 'festival', label: 'Festival' },
  { value: 'business', label: 'Business' },
];

const MOCK_PARTIES = [
  { id: '1', name: 'Rahim Store' },
  { id: '2', name: 'Karim Wholesale' },
  { id: '3', name: 'Naime Traders' },
];

export default function GreetingCardsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [previewCard, setPreviewCard] = useState<GreetingCard | null>(null);
  const [selectedParty, setSelectedParty] = useState(MOCK_PARTIES[0]);
  const [showPartyPicker, setShowPartyPicker] = useState(false);

  const filtered = filter === 'all' ? GREETING_CARDS : GREETING_CARDS.filter((c) => c.category === filter);

  const handleSendWhatsApp = () => {
    if (!previewCard) return;
    const msg = previewCard.message
      .replace('{party_name}', selectedParty.name)
      .replace('{amount}', '15,000')
      .replace('{date}', 'March 10, 2026')
      .replace('{business_name}', 'Mamun General Store')
      .replace('{years}', '5');
    const url = `whatsapp://send?text=${encodeURIComponent(msg)}`;
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        Alert.alert('Error', 'WhatsApp is not installed on this device.');
      }
    });
    setPreviewCard(null);
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Greeting Cards</Text>
      </View>

      <View style={s.filtersWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filtersScroll}>
          {CAT_FILTERS.map((cf) => (
            <Pressable
              key={cf.value}
              onPress={() => setFilter(cf.value)}
              style={[s.filterBtn, filter === cf.value && s.filterBtnActive]}
            >
              <Text style={[s.filterTxt, filter === cf.value && s.filterTxtActive]}>{cf.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {filtered.length === 0 ? (
          <View style={s.emptyBox}>
            <Send size={48} color="#9ca3af" style={{ marginBottom: 12 }} />
            <Text style={s.emptyTxt}>No cards in this category</Text>
          </View>
        ) : (
          <View style={s.grid}>
            {filtered.map((card) => (
              <Pressable key={card.id} style={[s.cardWrap, { backgroundColor: card.gradient[0] }]} onPress={() => setPreviewCard(card)}>
                <View style={s.cardInner}>
                  <Text style={s.cardEmoji}>{card.emoji}</Text>
                  <View>
                    <Text style={s.cardOcc}>{card.occasion}</Text>
                    <Text style={s.cardTitle} numberOfLines={2}>{card.title}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      <Modal visible={!!previewCard} transparent animationType="slide" onRequestClose={() => setPreviewCard(null)}>
        <View style={s.modalOverlay}>
          <View style={[s.modalContent, { paddingBottom: Math.max(insets.bottom, 24) }]}>
            <View style={s.mHeader}>
              <View style={s.mTitleRow}>
                <Text style={s.mTitleEmoji}>{previewCard?.emoji}</Text>
                <Text style={s.mTitle}>{previewCard?.title}</Text>
              </View>
              <Pressable onPress={() => setPreviewCard(null)} style={s.closeBtn}><X size={20} color="#6b7280" /></Pressable>
            </View>

            {previewCard && (
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.mScroll}>
                <View style={[s.prevCard, { backgroundColor: previewCard.gradient[0] }]}>
                  <Text style={s.pcEmoji}>{previewCard.emoji}</Text>
                  <Text style={s.pcTitle}>{previewCard.title}</Text>
                  <Text style={s.pcMsg}>
                    {previewCard.message
                      .replace('{party_name}', selectedParty.name)
                      .replace('{amount}', '15,000')
                      .replace('{date}', 'March 10, 2026')
                      .replace('{business_name}', 'Mamun General Store')
                      .replace('{years}', '5')}
                  </Text>
                </View>

                <View style={s.partySec}>
                  <Text style={s.pLbl}>Send to</Text>
                  <Pressable style={s.pSelect} onPress={() => setShowPartyPicker(!showPartyPicker)}>
                    <Text style={s.pSelectTxt}>{selectedParty.name}</Text>
                    <ChevronDown size={16} color="#9ca3af" />
                  </Pressable>
                  {showPartyPicker && (
                    <View style={s.pList}>
                      {MOCK_PARTIES.map(p => (
                        <Pressable key={p.id} style={[s.pItem, selectedParty.id === p.id && s.pItemActive]} onPress={() => { setSelectedParty(p); setShowPartyPicker(false); }}>
                          <Text style={[s.pItemTxt, selectedParty.id === p.id && s.pItemTxtActive]}>{p.name}</Text>
                        </Pressable>
                      ))}
                    </View>
                  )}
                </View>

                <Pressable style={s.sendBtn} onPress={handleSendWhatsApp}>
                  <Send size={16} color="#ffffff" style={{ marginRight: 8 }} />
                  <Text style={s.sendTxt}>Send via WhatsApp</Text>
                </Pressable>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 44) / 2;

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  filtersWrap: { backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  filtersScroll: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  filterBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb' },
  filterBtnActive: { backgroundColor: '#10b981', borderColor: '#10b981' },
  filterTxt: { fontSize: 14, fontWeight: '500', color: '#4b5563' },
  filterTxtActive: { color: '#ffffff' },
  scroll: { padding: 16, paddingBottom: 40 },
  emptyBox: { alignItems: 'center', justifyContent: 'center', paddingVertical: 64 },
  emptyTxt: { fontSize: 14, fontWeight: '500', color: '#6b7280' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cardWrap: { width: cardWidth, aspectRatio: 3/4, borderRadius: 16, overflow: 'hidden' },
  cardInner: { flex: 1, padding: 16, justifyContent: 'space-between' },
  cardEmoji: { fontSize: 32 },
  cardOcc: { fontSize: 10, fontWeight: '600', color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: 1 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#ffffff', marginTop: 2, lineHeight: 18 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '90%' },
  mHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  mTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  mTitleEmoji: { fontSize: 20 },
  mTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  closeBtn: { padding: 4 },
  mScroll: { padding: 20 },
  prevCard: { borderRadius: 16, padding: 24, marginBottom: 24 },
  pcEmoji: { fontSize: 40 },
  pcTitle: { fontSize: 18, fontWeight: '700', color: '#ffffff', marginTop: 8 },
  pcMsg: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 8, lineHeight: 22 },
  partySec: { marginBottom: 24 },
  pLbl: { fontSize: 12, fontWeight: '600', color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  pSelect: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 48, paddingHorizontal: 16 },
  pSelectTxt: { fontSize: 14, fontWeight: '500', color: '#111827' },
  pList: { marginTop: 4, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, overflow: 'hidden' },
  pItem: { paddingHorizontal: 16, paddingVertical: 12 },
  pItemActive: { backgroundColor: '#ecfdf5' },
  pItemTxt: { fontSize: 14, color: '#374151' },
  pItemTxtActive: { color: '#059669', fontWeight: '500' },
  sendBtn: { flexDirection: 'row', height: 48, backgroundColor: '#059669', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sendTxt: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
});
