import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Globe, FileText, Shield, Code2, Heart, ExternalLink } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://facebook.com' },
  { name: 'Twitter', url: 'https://twitter.com' },
  { name: 'Instagram', url: 'https://instagram.com' },
  { name: 'YouTube', url: 'https://youtube.com' },
];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', icon: Shield, url: 'https://hellokhata.com/privacy' },
  { label: 'Terms of Service', icon: FileText, url: 'https://hellokhata.com/terms' },
  { label: 'Open Source Licenses', icon: Code2, url: 'https://hellokhata.com/licenses' },
];

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>About</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.brandWrap}>
          <View style={s.logoBox}>
            <Text style={s.logoTxt}>HK</Text>
          </View>
          <Text style={s.brandTitle}>HelloKhata</Text>
          <Text style={s.brandSub}>Smart Bookkeeping for Every Business</Text>
        </View>

        <View style={s.secWrap}>
          <View style={s.infoCard}>
            <View style={s.infoRow}>
              <Text style={s.infoLbl}>Version</Text>
              <Text style={s.infoVal}>1.0.0</Text>
            </View>
            <View style={s.infoRow}>
              <Text style={s.infoLbl}>Build</Text>
              <Text style={s.infoVal}>2026.03.04</Text>
            </View>
            <View style={s.infoRow}>
              <Text style={s.infoLbl}>Platform</Text>
              <Text style={s.infoVal}>React Native (Expo)</Text>
            </View>
            <View style={[s.infoRow, { borderBottomWidth: 0 }]}>
              <Text style={s.infoLbl}>Framework</Text>
              <Text style={s.infoVal}>Expo Router</Text>
            </View>
          </View>
        </View>

        <View style={s.secWrap}>
          <Text style={s.secTitle}>Legal</Text>
          <View style={s.legalCard}>
            {LEGAL_LINKS.map((link, i) => (
              <Pressable
                key={link.label}
                onPress={() => Linking.openURL(link.url)}
                style={[s.legalRow, i === LEGAL_LINKS.length - 1 && { borderBottomWidth: 0 }]}
              >
                <View style={s.legalIconBox}><link.icon size={16} color="#6b7280" /></View>
                <Text style={s.legalTxt}>{link.label}</Text>
                <ExternalLink size={16} color="#d1d5db" />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={s.secWrap}>
          <Text style={s.secTitle}>Follow Us</Text>
          <View style={s.socialCard}>
            {SOCIAL_LINKS.map((social) => (
              <Pressable key={social.name} onPress={() => Linking.openURL(social.url)} style={s.socialBtn}>
                <Globe size={20} color="#6b7280" />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={s.secWrap}>
          <View style={s.infoCard}>
            <View style={s.devHead}>
              <View style={s.devIconBox}><Code2 size={20} color="#ffffff" /></View>
              <View>
                <Text style={s.devTitle}>Development Team</Text>
                <Text style={s.devSub}>Built with ❤️ and cutting-edge tech</Text>
              </View>
            </View>
            <View style={s.infoRow}>
              <Text style={s.infoLbl}>Lead Developer</Text>
              <Text style={s.infoVal}>Z.ai Team</Text>
            </View>
            <View style={s.infoRow}>
              <Text style={s.infoLbl}>Design</Text>
              <Text style={s.infoVal}>HelloKhata Design Lab</Text>
            </View>
            <View style={[s.infoRow, { borderBottomWidth: 0 }]}>
              <Text style={s.infoLbl}>AI Engine</Text>
              <Text style={s.infoVal}>z-ai-web-dev-sdk</Text>
            </View>
          </View>
        </View>

        <View style={s.footer}>
          <View style={s.madeIn}>
            <Text style={s.miTxt}>Made with</Text>
            <Heart size={14} color="#f87171" fill="#f87171" />
            <Text style={s.miTxt}>in Bangladesh 🇧🇩</Text>
          </View>
          <Text style={s.cTxt}>© 2026 HelloKhata. All rights reserved.</Text>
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
  brandWrap: { alignItems: 'center', paddingTop: 32, paddingBottom: 24 },
  logoBox: { width: 80, height: 80, borderRadius: 24, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  logoTxt: { fontSize: 24, fontWeight: '700', color: '#ffffff' },
  brandTitle: { fontSize: 24, fontWeight: '700', color: '#059669' },
  brandSub: { fontSize: 14, color: '#6b7280', marginTop: 4 },
  secWrap: { marginBottom: 16 },
  secTitle: { fontSize: 12, fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, paddingHorizontal: 4 },
  infoCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  infoLbl: { fontSize: 14, color: '#6b7280' },
  infoVal: { fontSize: 14, fontWeight: '600', color: '#111827' },
  legalCard: { backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden' },
  legalRow: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  legalIconBox: { width: 32, height: 32, borderRadius: 8, backgroundColor: '#f9fafb', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  legalTxt: { flex: 1, fontSize: 14, fontWeight: '500', color: '#1f2937' },
  socialCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', padding: 16 },
  socialBtn: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#f9fafb', alignItems: 'center', justifyContent: 'center' },
  devHead: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  devIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#10b981', alignItems: 'center', justifyContent: 'center' },
  devTitle: { fontSize: 14, fontWeight: '700', color: '#111827' },
  devSub: { fontSize: 12, color: '#6b7280' },
  footer: { alignItems: 'center', marginTop: 24, paddingBottom: 16 },
  madeIn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  miTxt: { fontSize: 14, color: '#9ca3af' },
  cTxt: { fontSize: 10, color: '#d1d5db', marginTop: 6 },
});
