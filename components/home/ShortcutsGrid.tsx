import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { UserPlus, Receipt, ArrowDownLeft, ArrowUpRight, ShoppingBag, Package, Wallet } from 'lucide-react-native';
import { SHORTCUT_ITEMS } from '../../lib/constants';
import { Colors, Typography } from '../../lib/theme';

const ICON_MAP: Record<string, React.ElementType> = {
  UserPlus, Receipt, ArrowDownLeft, ArrowUpRight, ShoppingBag, Package, Wallet,
};

const DOT_COLORS: Record<string, string> = {
  'add-party': Colors.forest, 'add-sale': Colors.mint, 'payment-in': Colors.mint,
  'payment-out': Colors.rose, 'add-purchase': Colors.amber, 'add-item': Colors.forest,
  'expense': Colors.rose,
};

const GRADIENT_BG: Record<string, string> = {
  'add-party': 'rgba(15, 61, 46, 0.1)', 'add-sale': 'rgba(47, 143, 110, 0.1)', 'payment-in': 'rgba(47, 143, 110, 0.1)',
  'payment-out': 'rgba(196, 84, 58, 0.1)', 'add-purchase': 'rgba(232, 163, 61, 0.1)', 'add-item': 'rgba(15, 61, 46, 0.1)',
  'expense': 'rgba(196, 84, 58, 0.1)',
};

const ICON_COLORS: Record<string, string> = {
  'add-party': Colors.forest, 'add-sale': Colors.mint, 'payment-in': Colors.mint,
  'payment-out': Colors.rose, 'add-purchase': Colors.amber, 'add-item': Colors.forest,
  'expense': Colors.rose,
};

export function ShortcutsGrid() {
  const router = useRouter();

  return (
    <View style={s.container}>
      <Text style={s.title}>QUICK ACTIONS</Text>
      <View style={s.grid}>
        {SHORTCUT_ITEMS.map((item) => {
          const IconComp = ICON_MAP[item.icon];
          const bgColor = GRADIENT_BG[item.id] || '#f3f4f6';
          const dotColor = DOT_COLORS[item.id] || '#9ca3af';
          const iconColor = ICON_COLORS[item.id] || '#374151';

          return (
            <Pressable
              key={item.id}
              style={({ pressed }) => [s.card, pressed && s.cardPressed]}
              onPress={() => router.push(`/(screens)/${item.id}` as any)}
            >
              <View style={s.iconWrapper}>
                <View style={[s.iconBox, { backgroundColor: bgColor }]}>
                  {IconComp && <IconComp size={18} color={iconColor} />}
                </View>
                <View style={[s.dot, { backgroundColor: dotColor }]} />
                {item.id === 'add-sale' && (
                  <View style={s.badge}>
                    <Text style={s.badgeText}>New</Text>
                  </View>
                )}
              </View>
              <Text style={s.label} numberOfLines={2}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 12 },
  title: { ...Typography.overline, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  card: { width: '22.5%', alignItems: 'center', backgroundColor: Colors.cream, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 4, borderWidth: 1, borderColor: Colors.paper, shadowColor: Colors.ink, shadowOpacity: 0.02, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 1 },
  cardPressed: { transform: [{ scale: 0.95 }], backgroundColor: Colors.paper },
  iconWrapper: { position: 'relative', marginBottom: 6 },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: 4, borderWidth: 2, borderColor: Colors.cream },
  badge: { position: 'absolute', top: -4, left: -4, backgroundColor: Colors.amber, paddingHorizontal: 4, paddingVertical: 2, borderRadius: 8, shadowColor: Colors.ink, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  badgeText: { color: '#ffffff', fontSize: 7, fontWeight: '700', fontFamily: 'Inter_700Bold' },
  label: { ...Typography.labelMini, textAlign: 'center', lineHeight: 12 },
});
