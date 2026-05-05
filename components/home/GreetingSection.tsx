import React, { useMemo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Sun, Moon, CloudSun, Lightbulb, Store, Bell } from 'lucide-react-native';
import { useAppStore } from '../../lib/store';
import { CATEGORY_ICONS } from '../../lib/constants';
import { NotificationPanel } from './NotificationPanel';
import { Colors, Typography } from '../../lib/theme';

const BUSINESS_TIPS = [
  'Track every small expense — they add up faster than you think!',
  'Send payment reminders on time to maintain healthy cash flow.',
  'Review your top-selling items weekly to optimize stock levels.',
  'Record transactions daily to keep your books accurate.',
  'Set aside a portion of profits for business growth and emergencies.',
  'A penny saved is a penny earned — watch your margins closely.',
  'Happy customers are your best marketing — keep them satisfied.',
  'Cash flow is the lifeblood of business — monitor it daily.',
];

const MOTIVATIONAL_QUOTES = [
  '"The secret of getting ahead is getting started." — Mark Twain',
  '"It always seems impossible until it\'s done." — Nelson Mandela',
  '"Small daily improvements over time lead to stunning results." — Robin Sharma',
  '"Success is the sum of small efforts repeated day in and day out." — Robert Collier',
  '"Don\'t watch the clock; do what it does. Keep going." — Sam Levenson',
  '"The only way to do great work is to love what you do." — Steve Jobs',
  '"Opportunities don\'t happen. You create them." — Chris Grosser',
];

function getGreetingInfo() {
  const hour = new Date().getHours();
  if (hour < 12) return { greeting: 'Good Morning', Icon: Sun, iconColor: '#f59e0b' };
  if (hour < 17) return { greeting: 'Good Afternoon', Icon: CloudSun, iconColor: '#f97316' };
  return { greeting: 'Good Evening', Icon: Moon, iconColor: '#818cf8' };
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function getTipOfTheDay(): string {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return BUSINESS_TIPS[dayOfYear % BUSINESS_TIPS.length];
}

function getQuoteOfTheDay(): string {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];
}

export function GreetingSection() {
  const currentUser = useAppStore((s) => s.currentUser);
  const currentBusiness = useAppStore((s) => s.currentBusiness);
  const { greeting, Icon, iconColor } = useMemo(() => getGreetingInfo(), []);
  const dateStr = useMemo(() => formatDate(), []);
  const tip = useMemo(() => getTipOfTheDay(), []);
  const quote = useMemo(() => getQuoteOfTheDay(), []);
  const [showNotifications, setShowNotifications] = React.useState(false);
  
  const userName = currentUser?.name ?? 'User';
  const categoryEmoji = currentBusiness?.category ? CATEGORY_ICONS[currentBusiness.category] ?? '🏪' : '🏪';

  return (
    <View style={s.container}>
      <View style={s.card}>
        <View style={[s.blob1, { backgroundColor: 'rgba(167,243,208,0.4)' }]} />
        <View style={[s.blob2, { backgroundColor: 'rgba(204,251,241,0.3)' }]} />
        
        <View style={s.headerRow}>
          <View style={s.iconBox}>
            <Icon size={18} color={iconColor} />
          </View>
          <View style={s.textCol}>
            <Text style={s.greetingText} numberOfLines={1}>{greeting}, {userName}! {categoryEmoji}</Text>
          </View>
          <Pressable onPress={() => setShowNotifications(true)} style={s.bellBtn}>
            <Bell size={20} color={Colors.cream} />
          </Pressable>
        </View>
        
        <Text style={s.dateText}>{dateStr}</Text>
        
        <View style={s.tipBox}>
          <Lightbulb size={14} color={Colors.amber} style={s.tipIcon} />
          <Text style={s.tipText}>{tip}</Text>
        </View>
        
        <View style={s.quoteBox}>
          <Store size={14} color={Colors.mint} style={s.quoteIcon} />
          <Text style={s.quoteText}>{quote}</Text>
        </View>
      </View>
      <NotificationPanel visible={showNotifications} onClose={() => setShowNotifications(false)} />
    </View>
  );
}

const s = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingTop: 12 },
  card: { overflow: 'hidden', borderRadius: 16, backgroundColor: Colors.forest, borderWidth: 1, borderColor: Colors.forest, padding: 20 },
  blob1: { position: 'absolute', top: -32, right: -32, width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(250, 247, 240, 0.1)' },
  blob2: { position: 'absolute', bottom: -24, left: -24, width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(232, 163, 61, 0.1)' },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  iconBox: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(250, 247, 240, 0.2)', alignItems: 'center', justifyContent: 'center' },
  textCol: { flex: 1 },
  greetingText: { ...Typography.hero, fontSize: 18, color: Colors.cream },
  bellBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(250, 247, 240, 0.2)', alignItems: 'center', justifyContent: 'center' },
  dateText: { ...Typography.labelMini, color: 'rgba(250, 247, 240, 0.7)', marginBottom: 12, paddingLeft: 46 },
  tipBox: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, backgroundColor: 'rgba(250, 247, 240, 0.1)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, marginBottom: 12 },
  tipIcon: { marginTop: 2 },
  tipText: { flex: 1, ...Typography.labelMini, lineHeight: 16, color: Colors.cream },
  quoteBox: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, backgroundColor: 'rgba(250, 247, 240, 0.05)', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: 'rgba(250, 247, 240, 0.1)' },
  quoteIcon: { marginTop: 2 },
  quoteText: { flex: 1, ...Typography.overline, fontSize: 9, color: 'rgba(250, 247, 240, 0.6)', fontStyle: 'italic', textTransform: 'none' },
});
