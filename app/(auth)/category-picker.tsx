import { useState, useMemo } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { BUSINESS_CATEGORIES, CATEGORY_ICONS } from '../../lib/constants';
import { Colors, Typography } from '../../lib/theme';
import { ChevronLeft, Search, X } from 'lucide-react-native';

export default function CategoryPickerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const selectedCategory = useAppStore((s) => s.selectedCategory);
  const setSelectedCategory = useAppStore((s) => s.setSelectedCategory);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return [...BUSINESS_CATEGORIES];
    const q = search.toLowerCase();
    return BUSINESS_CATEGORIES.filter((c) => c.toLowerCase().includes(q));
  }, [search]);

  const handleSelect = (cat: string) => {
    setSelectedCategory(cat);
    setTimeout(() => router.back(), 280);
  };

  return (
    <View style={[s.screen, { paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <ChevronLeft size={24} color={Colors.ink} />
        </Pressable>
        <Text style={s.headerTitle}>Select Category</Text>
      </View>

      {/* Search bar */}
      <View style={s.searchWrap}>
        <Search size={18} color={Colors.inkMuted} />
        <TextInput
          style={s.searchInput}
          placeholder="Search categories..."
          placeholderTextColor={Colors.inkMuted}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')} hitSlop={8}>
            <X size={18} color={Colors.inkMuted} />
          </Pressable>
        )}
      </View>

      {/* Empty state */}
      {filtered.length === 0 && (
        <View style={s.empty}>
          <Text style={s.emptyIcon}>🔍</Text>
          <Text style={s.emptyText}>No categories found</Text>
        </View>
      )}

      {/* Category list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item}
        contentContainerStyle={[s.listContent, { paddingBottom: insets.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => {
          const isSelected = item === selectedCategory;
          const emoji = CATEGORY_ICONS[item] || '📦';
          return (
            <Pressable
              onPress={() => handleSelect(item)}
              style={({ pressed }) => [s.row, isSelected && s.rowSelected, pressed && s.rowPressed]}
            >
              <View style={[s.emojiBox, isSelected && s.emojiBoxSelected]}>
                <Text style={s.emoji}>{emoji}</Text>
              </View>
              <Text style={[s.catName, isSelected && s.catNameSelected]}>{item}</Text>
              {isSelected && (
                <View style={s.checkCircle}>
                  <Text style={s.checkTxt}>✓</Text>
                </View>
              )}
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: Colors.paper,
  },
  headerTitle: { ...Typography.sectionHeader, color: Colors.ink },
  searchWrap: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginHorizontal: 16, marginTop: 12, marginBottom: 8,
    height: 48, borderRadius: 12, borderWidth: 1.5,
    borderColor: Colors.paper, backgroundColor: Colors.paper,
    paddingHorizontal: 16,
  },
  searchInput: { flex: 1, ...Typography.body, color: Colors.ink, paddingVertical: 0 },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 40 },
  emptyText: { ...Typography.body, marginTop: 12, color: Colors.inkMuted },
  listContent: { paddingHorizontal: 12, paddingBottom: 32 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 12, paddingVertical: 12, borderRadius: 14,
    marginVertical: 4, borderWidth: 1, borderColor: 'transparent',
  },
  rowSelected: { backgroundColor: 'rgba(47, 143, 110, 0.1)', borderColor: 'rgba(47, 143, 110, 0.2)' },
  rowPressed: { backgroundColor: Colors.paper },
  emojiBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: Colors.paper, alignItems: 'center', justifyContent: 'center' },
  emojiBoxSelected: { backgroundColor: 'rgba(47, 143, 110, 0.15)' },
  emoji: { fontSize: 20 },
  catName: { flex: 1, ...Typography.body, color: Colors.ink },
  catNameSelected: { color: Colors.mint, fontFamily: 'Inter_600SemiBold' },
  checkCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: Colors.mint, alignItems: 'center', justifyContent: 'center' },
  checkTxt: { fontSize: 13, color: Colors.cream, fontWeight: '700' },
});
