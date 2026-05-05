import React from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Check, Crown, Star, Building, Sparkles, Shield } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { useTranslation } from '../../lib/i18n';

interface Plan {
  name: string;
  nameBn: string;
  price: string;
  period: string;
  periodBn: string;
  icon: any;
  colors: string[];
  features: { text: string; included: boolean }[];
  isCurrent?: boolean;
  highlighted?: boolean;
  popular?: boolean;
}

const PLANS: Plan[] = [
  {
    name: 'Free', nameBn: 'ফ্রি', price: 'Tk 0', period: 'forever', periodBn: 'চিরকাল',
    icon: Star, colors: ['#9ca3af', '#6b7280'], isCurrent: true,
    features: [
      { text: 'Up to 100 transactions/month', included: true },
      { text: 'Up to 50 parties', included: true },
      { text: 'Up to 100 items', included: true },
      { text: 'Basic reports', included: true },
      { text: 'AI Chat Assistant', included: false },
    ],
  },
  {
    name: 'Pro', nameBn: 'প্রো', price: 'Tk 299', period: '/month', periodBn: '/মাস',
    icon: Crown, colors: ['#10b981', '#059669'], highlighted: true, popular: true,
    features: [
      { text: 'Unlimited transactions', included: true },
      { text: 'Unlimited parties', included: true },
      { text: 'Unlimited items', included: true },
      { text: 'AI Chat Assistant', included: true },
      { text: 'Custom invoice templates', included: true },
    ],
  },
];

const COMPARISON = [
  { name: 'Transactions', free: '100/mo', pro: 'Unlimited' },
  { name: 'Parties', free: '50', pro: 'Unlimited' },
  { name: 'Items', free: '100', pro: 'Unlimited' },
  { name: 'AI Assistant', free: '✕', pro: '✓' },
];

export default function SubscriptionScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, lang } = useTranslation();

  const handleUpgrade = (plan: Plan) => {
    if (plan.isCurrent) return;
    Alert.alert('Coming Soon', 'Payment integration is being finalized. Stay tuned!');
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>{t('subscription')}</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.heroBanner}>
          <View style={s.heroInfo}>
            <View style={s.heroHead}>
              <Sparkles size={20} color="#ffffff" style={{ marginRight: 8 }} />
              <Text style={s.heroTitle}>{t('current_plan')}</Text>
              <View style={s.badge}><Text style={s.badgeTxt}>Free</Text></View>
            </View>
            <Text style={s.heroSub}>{lang === 'bn' ? 'আপনি ফ্রি প্ল্যানে আছেন। আরও ফিচার আনলক করতে আপগ্রেড করুন।' : 'You are on the Free plan. Upgrade to unlock more features.'}</Text>
          </View>
        </View>

        {PLANS.map((plan, idx) => {
          const Icon = plan.icon;
          return (
            <View key={plan.name} style={[s.planCard, plan.highlighted && s.planCardHighlight]}>
              <View style={[s.planStrip, { backgroundColor: plan.colors[0] }]} />
              {plan.popular && (
                <View style={s.popBadge}><Text style={s.popBadgeTxt}>⭐ {t('most_popular')}</Text></View>
              )}
              <View style={s.planBody}>
                <View style={s.planHead}>
                  <View style={[s.planIconBox, { backgroundColor: plan.colors[0] }]}><Icon size={24} color="#ffffff" /></View>
                  <View style={s.planTitleBox}>
                    <Text style={s.planName}>{lang === 'bn' ? plan.nameBn : plan.name}</Text>
                    <View style={s.priceRow}>
                      <Text style={s.price}>{plan.price}</Text>
                      <Text style={s.period}>{lang === 'bn' ? plan.periodBn : plan.period}</Text>
                    </View>
                  </View>
                </View>

                <View style={s.featList}>
                  {plan.features.map((f, fi) => (
                    <View key={fi} style={s.featRow}>
                      <Check size={14} color={f.included ? '#10b981' : '#d1d5db'} style={{ marginRight: 8 }} />
                      <Text style={[s.featTxt, !f.included && s.featTxtOff]}>{f.text}</Text>
                    </View>
                  ))}
                </View>

                <Pressable
                  style={[s.cta, plan.isCurrent ? s.ctaOff : (plan.highlighted ? s.ctaHighlight : s.ctaOutline)]}
                  onPress={() => handleUpgrade(plan)}
                  disabled={plan.isCurrent}
                >
                  <Text style={[s.ctaTxt, (plan.highlighted && !plan.isCurrent) && s.ctaTxtHigh, plan.isCurrent && s.ctaTxtOff]}>
                    {plan.isCurrent ? 'Current Plan' : 'Upgrade Now'}
                  </Text>
                </Pressable>
              </View>
            </View>
          );
        })}

        <View style={s.compCard}>
          <Text style={s.compTitle}>{t('feature_comparison')}</Text>
          <View style={s.compTable}>
            <View style={s.trHead}>
              <Text style={s.th}>Feature</Text>
              <Text style={s.thC}>Free</Text>
              <Text style={s.thC}>Pro</Text>
            </View>
            {COMPARISON.map((row, ri) => (
              <View key={ri} style={[s.tr, ri % 2 === 1 && s.trAlt]}>
                <Text style={s.td}>{row.name}</Text>
                <Text style={s.tdC}>{row.free}</Text>
                <Text style={s.tdCGreen}>{row.pro}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={s.trialCard}>
          <Shield size={14} color="#10b981" style={{ marginRight: 6 }} />
          <View>
            <Text style={s.trialTxt}>7-day free trial included</Text>
            <Text style={s.trialSub}>No credit card required. Cancel anytime.</Text>
          </View>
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
  heroBanner: { backgroundColor: '#059669', borderRadius: 20, padding: 20, marginBottom: 16 },
  heroInfo: {},
  heroHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  heroTitle: { fontSize: 16, fontWeight: '700', color: '#ffffff' },
  badge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginLeft: 8 },
  badgeTxt: { color: '#ffffff', fontSize: 10, fontWeight: '700' },
  heroSub: { fontSize: 13, color: '#d1fae5', lineHeight: 18 },
  planCard: { backgroundColor: '#ffffff', borderRadius: 20, marginBottom: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#e5e7eb' },
  planCardHighlight: { borderColor: '#10b981', shadowColor: '#10b981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4 },
  planStrip: { height: 4 },
  popBadge: { position: 'absolute', top: 12, right: 12, backgroundColor: '#10b981', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  popBadgeTxt: { color: '#ffffff', fontSize: 10, fontWeight: '700' },
  planBody: { padding: 20 },
  planHead: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  planIconBox: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  planTitleBox: { flex: 1 },
  planName: { fontSize: 18, fontWeight: '700', color: '#111827' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: 2 },
  price: { fontSize: 24, fontWeight: '800', color: '#111827' },
  period: { fontSize: 12, color: '#9ca3af' },
  featList: { gap: 12, marginBottom: 24 },
  featRow: { flexDirection: 'row', alignItems: 'center' },
  featTxt: { fontSize: 14, color: '#4b5563' },
  featTxtOff: { color: '#d1d5db', textDecorationLine: 'line-through' },
  cta: { height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  ctaHighlight: { backgroundColor: '#10b981' },
  ctaOutline: { borderWidth: 1, borderColor: '#e5e7eb' },
  ctaOff: { backgroundColor: '#f9fafb' },
  ctaTxt: { fontSize: 14, fontWeight: '700', color: '#111827' },
  ctaTxtHigh: { color: '#ffffff' },
  ctaTxtOff: { color: '#9ca3af' },
  compCard: { backgroundColor: '#ffffff', borderRadius: 20, borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden', marginTop: 8 },
  compTitle: { fontSize: 14, fontWeight: '700', color: '#111827', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  compTable: {},
  trHead: { flexDirection: 'row', backgroundColor: '#f9fafb', paddingHorizontal: 16, paddingVertical: 10 },
  th: { flex: 2, fontSize: 12, fontWeight: '600', color: '#6b7280' },
  thC: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600', color: '#6b7280' },
  tr: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12 },
  trAlt: { backgroundColor: '#f9fafb' },
  td: { flex: 2, fontSize: 12, fontWeight: '500', color: '#374151' },
  tdC: { flex: 1, textAlign: 'center', fontSize: 12, color: '#9ca3af' },
  tdCGreen: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600', color: '#10b981' },
  trialCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, backgroundColor: '#ffffff', borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', marginTop: 16 },
  trialTxt: { fontSize: 12, fontWeight: '600', color: '#374151' },
  trialSub: { fontSize: 10, color: '#9ca3af' },
});
