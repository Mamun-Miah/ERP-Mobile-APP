import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Linking, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Search, Phone, MessageCircle, Mail, Bot, Star, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  { id: '1', question: 'How do I add a new transaction?', answer: 'Tap the + button on the Transactions tab or use the "Add Sale" shortcut on the home screen.' },
  { id: '2', question: 'How do I create an invoice for a sale?', answer: 'When creating a sale, fill in the items and amounts, then tap "Save". After saving, you\'ll see an option to "View Invoice".' },
  { id: '3', question: 'Can I import data from another app?', answer: 'Yes! Go to More → Import Data. You can import transactions, parties, and items from CSV or XLSX files.' },
];

export default function HelpSupportScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [rating, setRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const filteredFAQs = searchQuery.trim()
    ? FAQ_ITEMS.filter((faq) => faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || faq.answer.toLowerCase().includes(searchQuery.toLowerCase()))
    : FAQ_ITEMS;

  const handleRate = (stars: number) => {
    setRating(stars);
    setHasRated(true);
    if (stars >= 4) {
      Alert.alert('Thank You', 'Thanks for the great rating! 🎉');
    } else {
      Alert.alert('Feedback', "Thanks for your feedback! We'll work to improve.");
    }
  };

  const handleWhatsApp = () => {
    Linking.openURL('https://wa.me/').catch(() => Alert.alert('Error', 'Could not open WhatsApp'));
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Help & Support</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.searchWrap}>
          <Search size={16} color="#9ca3af" style={s.searchIcon} />
          <TextInput
            style={s.searchInput}
            placeholder="Search for help..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
        </View>

        <Pressable style={s.aiBanner} onPress={() => router.push('/')}>
          <View style={s.aiIconBox}><Bot size={24} color="#ffffff" /></View>
          <View style={s.aiInfo}>
            <Text style={s.aiTitle}>Chat with AI Assistant</Text>
            <Text style={s.aiSub}>Get instant answers to your questions</Text>
          </View>
          <ChevronRight size={20} color="rgba(255,255,255,0.6)" />
        </Pressable>

        <View style={s.secWrap}>
          <Text style={s.secTitle}>Frequently Asked Questions {searchQuery.trim() ? `(${filteredFAQs.length})` : ''}</Text>
          <View style={s.faqList}>
            {filteredFAQs.map((faq) => {
              const isExpanded = expandedFaq === faq.id;
              return (
                <View key={faq.id} style={s.faqItem}>
                  <Pressable style={s.faqHead} onPress={() => setExpandedFaq(isExpanded ? null : faq.id)}>
                    <Text style={s.faqQ}>{faq.question}</Text>
                    {isExpanded ? <ChevronUp size={16} color="#9ca3af" /> : <ChevronDown size={16} color="#9ca3af" />}
                  </Pressable>
                  {isExpanded && <Text style={s.faqA}>{faq.answer}</Text>}
                </View>
              );
            })}
            {filteredFAQs.length === 0 && (
              <View style={s.emptyBox}>
                <Search size={32} color="#9ca3af" style={{ marginBottom: 8 }} />
                <Text style={s.emptyTxt}>No results found</Text>
              </View>
            )}
          </View>
        </View>

        <View style={s.secWrap}>
          <Text style={s.secTitle}>Contact Us</Text>
          <View style={s.contactGrid}>
            <Pressable style={s.contactCard} onPress={() => Alert.alert('Call', 'Calling support...')}>
              <View style={[s.cIconBox, { backgroundColor: '#ecfdf5' }]}><Phone size={20} color="#059669" /></View>
              <Text style={s.cLbl}>Call Us</Text>
              <Text style={s.cSub}>+880 1XXX</Text>
            </Pressable>
            <Pressable style={s.contactCard} onPress={handleWhatsApp}>
              <View style={[s.cIconBox, { backgroundColor: '#dcfce7' }]}><MessageCircle size={20} color="#16a34a" /></View>
              <Text style={s.cLbl}>WhatsApp</Text>
              <Text style={s.cSub}>Chat with us</Text>
            </Pressable>
            <Pressable style={s.contactCard} onPress={() => Alert.alert('Email', 'Opening email...')}>
              <View style={[s.cIconBox, { backgroundColor: '#e0f2fe' }]}><Mail size={20} color="#0284c7" /></View>
              <Text style={s.cLbl}>Email</Text>
              <Text style={s.cSub}>support@</Text>
            </Pressable>
          </View>
        </View>

        <View style={s.secWrap}>
          <View style={s.rateCard}>
            <Text style={s.rTitle}>Rate HelloKhata</Text>
            <Text style={s.rSub}>{hasRated ? 'Thank you for your feedback!' : 'How would you rate your experience?'}</Text>
            <View style={s.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Pressable key={star} onPress={() => handleRate(star)} style={s.starBtn}>
                  <Star size={28} color={star <= rating ? '#fbbf24' : '#d1d5db'} fill={star <= rating ? '#fbbf24' : 'transparent'} />
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <View style={s.footerInfo}>
          <Text style={s.fiTxt}>HelloKhata v1.0.0 (Build 2026.03)</Text>
          <Text style={s.fiSub}>© 2026 HelloKhata. All rights reserved.</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { padding: 16, paddingBottom: 40 },
  searchWrap: { position: 'relative', justifyContent: 'center', marginBottom: 16 },
  searchIcon: { position: 'absolute', left: 12, zIndex: 1 },
  searchInput: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, height: 44, paddingLeft: 36, paddingRight: 16, fontSize: 14, color: '#111827' },
  aiBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#10b981', borderRadius: 16, padding: 16, marginBottom: 24 },
  aiIconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  aiInfo: { flex: 1 },
  aiTitle: { fontSize: 14, fontWeight: '700', color: '#ffffff' },
  aiSub: { fontSize: 12, color: '#d1fae5', marginTop: 2 },
  secWrap: { marginBottom: 24 },
  secTitle: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 12 },
  faqList: { gap: 8 },
  faqItem: { backgroundColor: '#ffffff', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden' },
  faqHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14 },
  faqQ: { flex: 1, fontSize: 14, fontWeight: '500', color: '#111827', paddingRight: 12 },
  faqA: { paddingHorizontal: 14, paddingBottom: 14, fontSize: 14, color: '#4b5563', lineHeight: 20 },
  emptyBox: { alignItems: 'center', py: 24 },
  emptyTxt: { fontSize: 14, color: '#6b7280' },
  contactGrid: { flexDirection: 'row', gap: 12 },
  contactCard: { flex: 1, backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16, alignItems: 'center' },
  cIconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  cLbl: { fontSize: 12, fontWeight: '600', color: '#111827' },
  cSub: { fontSize: 10, color: '#9ca3af', marginTop: 2 },
  rateCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16, alignItems: 'center' },
  rTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  rSub: { fontSize: 12, color: '#6b7280', marginTop: 4, marginBottom: 12 },
  starsRow: { flexDirection: 'row', gap: 8 },
  starBtn: { padding: 4 },
  footerInfo: { alignItems: 'center', marginTop: 16 },
  fiTxt: { fontSize: 12, color: '#9ca3af' },
  fiSub: { fontSize: 10, color: '#d1d5db', marginTop: 4 },
});
