import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

import { Colors, Typography } from '../../lib/theme';

// Tab bar icon helper
function TabIcon({ label }: { label: string }) {
  return null;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // Each tab screen manages its own safe-area header
        tabBarStyle: {
          backgroundColor: Colors.cream,
          borderTopColor: Colors.paper,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
          elevation: 8,
          shadowColor: Colors.ink,
          shadowOpacity: 0.06,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: -2 },
        },
        tabBarActiveTintColor: Colors.forest,
        tabBarInactiveTintColor: Colors.inkMuted,
        tabBarLabelStyle: { ...Typography.labelMini, fontSize: 10, marginTop: 2 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: ({ color }) => <TabBarEmoji emoji="🏠" color={color} /> }}
      />
      <Tabs.Screen
        name="transactions"
        options={{ title: 'Transactions', tabBarIcon: ({ color }) => <TabBarEmoji emoji="📋" color={color} /> }}
      />
      <Tabs.Screen
        name="parties"
        options={{ title: 'Parties', tabBarIcon: ({ color }) => <TabBarEmoji emoji="👥" color={color} /> }}
      />
      <Tabs.Screen
        name="inventory"
        options={{ title: 'Inventory', tabBarIcon: ({ color }) => <TabBarEmoji emoji="📦" color={color} /> }}
      />
      <Tabs.Screen
        name="more"
        options={{ title: 'More', tabBarIcon: ({ color }) => <TabBarEmoji emoji="⋯" color={color} /> }}
      />
    </Tabs>
  );
}

import { Text } from 'react-native';
function TabBarEmoji({ emoji, color }: { emoji: string; color: string }) {
  return <Text style={{ fontSize: 22, opacity: color === Colors.forest ? 1 : 0.4 }}>{emoji}</Text>;
}
