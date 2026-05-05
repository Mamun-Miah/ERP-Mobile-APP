import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Modal, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Pencil, Trash2, FolderTree, Users, Package } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface CategoryItem {
  id: string;
  name: string;
  count: number;
  color: string;
  type: 'item' | 'party';
}

const mockItemCategories: CategoryItem[] = [
  { id: '1', name: 'Beverages', count: 24, color: '#10b981', type: 'item' },
  { id: '2', name: 'Grains & Rice', count: 18, color: '#f59e0b', type: 'item' },
  { id: '3', name: 'Dairy Products', count: 15, color: '#3b82f6', type: 'item' },
  { id: '4', name: 'Spices & Masala', count: 32, color: '#ef4444', type: 'item' },
];

const mockPartyCategories: CategoryItem[] = [
  { id: 'p1', name: 'Wholesale Dealers', count: 8, color: '#10b981', type: 'party' },
  { id: 'p2', name: 'Retail Customers', count: 45, color: '#3b82f6', type: 'party' },
];

export default function CategoryManagementScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'items' | 'parties'>('items');
  const [itemCategories, setItemCategories] = useState(mockItemCategories);
  const [partyCategories, setPartyCategories] = useState(mockPartyCategories);

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);

  const categories = activeTab === 'items' ? itemCategories : partyCategories;
  const setCategories = activeTab === 'items' ? setItemCategories : setPartyCategories;
  const typeLabel = activeTab === 'items' ? 'Item' : 'Party';
  const totalCount = categories.reduce((sum, c) => sum + c.count, 0);

  const handleAdd = () => {
    if (!newCategoryName.trim()) {
      Alert.alert('Error', 'Please enter a category name');
      return;
    }
    const colors = ['#10b981', '#f59e0b', '#3b82f6', '#ef4444', '#f97316', '#8b5cf6', '#06b6d4', '#ec4899'];
    const newCat: CategoryItem = {
      id: `new-${Date.now()}`,
      name: newCategoryName.trim(),
      count: 0,
      color: colors[Math.floor(Math.random() * colors.length)],
      type: activeTab,
    };
    setCategories([...categories, newCat]);
    setNewCategoryName('');
    setShowAddDialog(false);
  };

  const handleEdit = () => {
    if (!editingCategory || !newCategoryName.trim()) return;
    setCategories(categories.map((c) =>
      c.id === editingCategory.id ? { ...c, name: newCategoryName.trim() } : c
    ));
    setShowEditDialog(false);
    setEditingCategory(null);
    setNewCategoryName('');
  };

  const handleDelete = (cat: CategoryItem) => {
    if (cat.count > 0) {
      Alert.alert('Error', `Cannot delete "${cat.name}" — it has ${cat.count} ${activeTab === 'items' ? 'items' : 'parties'}.`);
      return;
    }
    Alert.alert('Delete Category', `Are you sure you want to delete "${cat.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete', 
        style: 'destructive',
        onPress: () => setCategories(categories.filter((c) => c.id !== cat.id))
      }
    ]);
  };

  const openEditDialog = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setNewCategoryName(cat.name);
    setShowEditDialog(true);
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Manage Categories</Text>
        <Pressable style={s.addBtn} onPress={() => { setNewCategoryName(''); setShowAddDialog(true); }}>
          <Plus size={20} color="#059669" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.sumCard}>
          <View style={s.sIconBox}><FolderTree size={20} color="#ffffff" /></View>
          <View style={{ flex: 1 }}>
            <Text style={s.sLbl}>Total Categories</Text>
            <Text style={s.sVal}>{categories.length}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={s.sLbl}>Total {activeTab === 'items' ? 'Items' : 'Parties'}</Text>
            <Text style={s.sVal}>{totalCount}</Text>
          </View>
        </View>

        <View style={s.tabsRow}>
          <Pressable style={[s.tabBtn, activeTab === 'items' && s.tabBtnActive]} onPress={() => setActiveTab('items')}>
            <Package size={14} color={activeTab === 'items' ? '#ffffff' : '#6b7280'} />
            <Text style={[s.tabTxt, activeTab === 'items' && s.tabTxtActive]}>Items</Text>
          </Pressable>
          <Pressable style={[s.tabBtn, activeTab === 'parties' && s.tabBtnActive]} onPress={() => setActiveTab('parties')}>
            <Users size={14} color={activeTab === 'parties' ? '#ffffff' : '#6b7280'} />
            <Text style={[s.tabTxt, activeTab === 'parties' && s.tabTxtActive]}>Parties</Text>
          </Pressable>
        </View>

        <View style={s.listWrap}>
          {categories.map((cat) => (
            <View key={cat.id} style={s.catCard}>
              <View style={[s.cIconWrap, { backgroundColor: `${cat.color}15` }]}>
                <View style={[s.cIconDot, { backgroundColor: cat.color }]} />
              </View>
              <View style={s.cInfo}>
                <Text style={s.cName}>{cat.name}</Text>
                <Text style={s.cSub}>{cat.count} {typeLabel}</Text>
              </View>
              <View style={s.cActions}>
                <Pressable style={s.cActionBtn} onPress={() => openEditDialog(cat)}><Pencil size={16} color="#9ca3af" /></Pressable>
                <Pressable style={s.cActionBtn} onPress={() => handleDelete(cat)}><Trash2 size={16} color="#f87171" /></Pressable>
              </View>
            </View>
          ))}
          {categories.length === 0 && (
            <View style={s.emptyState}>
              <FolderTree size={48} color="#d1d5db" />
              <Text style={s.eTitle}>No categories yet</Text>
              <Text style={s.eSub}>Tap + to create your first category</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <Modal visible={showAddDialog} transparent animationType="fade">
        <KeyboardAvoidingView style={s.modalOverlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={s.modalContent}>
            <Text style={s.modalTitle}>Add {typeLabel} Category</Text>
            <Text style={s.modalLbl}>Category Name</Text>
            <TextInput
              style={s.modalInput}
              placeholder={`e.g., ${activeTab === 'items' ? 'Beverages' : 'Wholesale Dealers'}`}
              value={newCategoryName}
              onChangeText={setNewCategoryName}
              autoFocus
            />
            <View style={s.modalActions}>
              <Pressable style={s.mBtnOut} onPress={() => setShowAddDialog(false)}><Text style={s.mBtnTxtOut}>Cancel</Text></Pressable>
              <Pressable style={s.mBtnPri} onPress={handleAdd}><Text style={s.mBtnTxtPri}>Add Category</Text></Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <Modal visible={showEditDialog} transparent animationType="fade">
        <KeyboardAvoidingView style={s.modalOverlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={s.modalContent}>
            <Text style={s.modalTitle}>Edit Category</Text>
            <Text style={s.modalLbl}>Category Name</Text>
            <TextInput
              style={s.modalInput}
              value={newCategoryName}
              onChangeText={setNewCategoryName}
              autoFocus
            />
            <View style={s.modalActions}>
              <Pressable style={s.mBtnOut} onPress={() => { setShowEditDialog(false); setEditingCategory(null); }}><Text style={s.mBtnTxtOut}>Cancel</Text></Pressable>
              <Pressable style={s.mBtnPri} onPress={handleEdit}><Text style={s.mBtnTxtPri}>Save Changes</Text></Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  addBtn: { padding: 4 },
  scroll: { padding: 16, paddingBottom: 100 },
  sumCard: { backgroundColor: '#059669', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  sIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  sLbl: { fontSize: 12, color: '#d1fae5' },
  sVal: { fontSize: 20, fontWeight: '700', color: '#ffffff' },
  tabsRow: { flexDirection: 'row', backgroundColor: '#f3f4f6', borderRadius: 8, padding: 4, marginTop: 16, marginBottom: 16 },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  tabBtnActive: { backgroundColor: '#10b981' },
  tabTxt: { fontSize: 12, fontWeight: '600', color: '#6b7280' },
  tabTxtActive: { color: '#ffffff' },
  listWrap: { gap: 12 },
  catCard: { backgroundColor: '#ffffff', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#e5e7eb', flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  cIconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cIconDot: { width: 16, height: 16, borderRadius: 8 },
  cInfo: { flex: 1 },
  cName: { fontSize: 14, fontWeight: '600', color: '#111827' },
  cSub: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  cActions: { flexDirection: 'row', gap: 4 },
  cActionBtn: { padding: 8, borderRadius: 8, backgroundColor: '#f9fafb' },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60 },
  eTitle: { fontSize: 14, fontWeight: '500', color: '#6b7280', marginTop: 12 },
  eSub: { fontSize: 12, color: '#9ca3af', marginTop: 4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 24 },
  modalContent: { backgroundColor: '#ffffff', borderRadius: 16, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: '600', color: '#111827', marginBottom: 16 },
  modalLbl: { fontSize: 12, fontWeight: '500', color: '#374151', marginBottom: 8 },
  modalInput: { backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, paddingHorizontal: 12, height: 44, fontSize: 14, color: '#111827', marginBottom: 24 },
  modalActions: { flexDirection: 'row', gap: 12 },
  mBtnOut: { flex: 1, height: 44, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  mBtnTxtOut: { fontSize: 14, fontWeight: '600', color: '#374151' },
  mBtnPri: { flex: 1, height: 44, borderRadius: 12, backgroundColor: '#059669', alignItems: 'center', justifyContent: 'center' },
  mBtnTxtPri: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
});
