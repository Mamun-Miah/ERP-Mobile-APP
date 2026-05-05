import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Switch, KeyboardAvoidingView, Platform, StyleSheet, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Info, Camera } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { CURRENCY_SYMBOL, DEFAULT_UNITS } from '../../lib/constants';

export default function AddItemScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [name, setName] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [category, setCategory] = useState('');
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [unit, setUnit] = useState('');
  const [showUnitPicker, setShowUnitPicker] = useState(false);
  const [openingStock, setOpeningStock] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [lowStockAlert, setLowStockAlert] = useState(false);
  const [lowStockThreshold, setLowStockThreshold] = useState('');
  const [description, setDescription] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [hsnCode, setHsnCode] = useState('');
  const [activeTab, setActiveTab] = useState<'stock'|'additional'>('stock');

  const canSave = name.trim().length >= 2 && unit;

  const CATEGORIES = ['Beverages', 'Grains', 'Oil', 'Spices', 'Dairy', 'Toiletries', 'Household', 'Snacks', 'Personal Care', 'Other'];

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>Add New Item</Text>
        <Pressable style={s.headerRight}><Info size={20} color="#6b7280" /></Pressable>
      </View>

      <View style={s.tabsWrap}>
        <View style={s.tabsRow}>
          <Pressable onPress={() => setActiveTab('stock')} style={[s.tabBtn, activeTab === 'stock' && s.tabBtnActive]}>
            <Text style={[s.tabTxt, activeTab === 'stock' && s.tabTxtActive]}>Stock Details</Text>
          </Pressable>
          <Pressable onPress={() => setActiveTab('additional')} style={[s.tabBtn, activeTab === 'additional' && s.tabBtnActive]}>
            <Text style={[s.tabTxt, activeTab === 'additional' && s.tabTxtActive]}>Additional Details</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {activeTab === 'stock' ? (
          <View style={s.section}>
            <View style={s.inputGroup}>
              <Text style={s.label}>Item Name *</Text>
              <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Enter item name" />
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>Short Code</Text>
              <TextInput style={s.input} value={shortCode} onChangeText={setShortCode} placeholder="e.g., MW1" />
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>Category</Text>
              <Pressable onPress={() => setShowCategoryPicker(true)} style={s.selectBtn}>
                <Text style={[s.selectTxt, !category && { color: '#9ca3af' }]}>{category || 'Select Category'}</Text>
              </Pressable>
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>Unit *</Text>
              <Pressable onPress={() => setShowUnitPicker(true)} style={s.selectBtn}>
                <Text style={[s.selectTxt, !unit && { color: '#9ca3af' }]}>{unit || 'Select Unit'}</Text>
              </Pressable>
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>Opening Stock</Text>
              <TextInput style={s.input} value={openingStock} onChangeText={setOpeningStock} placeholder="0" keyboardType="numeric" />
            </View>

            <View style={s.row}>
              <View style={s.inputCol}>
                <Text style={s.label}>Sales Price ({CURRENCY_SYMBOL})</Text>
                <TextInput style={s.input} value={salePrice} onChangeText={setSalePrice} placeholder="0" keyboardType="numeric" />
              </View>
              <View style={s.inputCol}>
                <Text style={s.label}>Purchase Price ({CURRENCY_SYMBOL})</Text>
                <TextInput style={s.input} value={purchasePrice} onChangeText={setPurchasePrice} placeholder="0" keyboardType="numeric" />
              </View>
            </View>

            <View style={s.switchCard}>
              <View style={s.switchTextCol}>
                <Text style={s.switchTitle}>Low Stock Alert</Text>
                <Text style={s.switchDesc}>Get notified when stock is low</Text>
              </View>
              <Switch value={lowStockAlert} onValueChange={setLowStockAlert} trackColor={{ true: '#10b981' }} />
            </View>

            {lowStockAlert && (
              <View style={s.inputGroup}>
                <Text style={s.label}>Low Stock Threshold</Text>
                <TextInput style={s.input} value={lowStockThreshold} onChangeText={setLowStockThreshold} placeholder="0" keyboardType="numeric" />
              </View>
            )}
          </View>
        ) : (
          <View style={s.section}>
            <View style={s.photoWrap}>
              <View style={s.photoBox}>
                <Camera size={32} color="#9ca3af" />
              </View>
              <Text style={s.photoLabel}>Add Item Image</Text>
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>Description</Text>
              <TextInput style={s.input} value={description} onChangeText={setDescription} placeholder="Item description" />
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>GST / Tax Rate (%)</Text>
              <TextInput style={s.input} value={taxRate} onChangeText={setTaxRate} placeholder="0" keyboardType="numeric" />
            </View>

            <View style={s.inputGroup}>
              <Text style={s.label}>HSN Code</Text>
              <TextInput style={s.input} value={hsnCode} onChangeText={setHsnCode} placeholder="Enter HSN code" />
            </View>
          </View>
        )}
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable disabled={!canSave} onPress={() => router.back()} style={[s.saveBtn, !canSave && s.saveBtnDisabled]}>
          <Text style={s.saveBtnTxt}>Save Item</Text>
        </Pressable>
      </View>

      <Modal visible={showCategoryPicker} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowCategoryPicker(false)}>
        <View style={[s.modalScreen, { paddingTop: Platform.OS === 'ios' ? 0 : insets.top }]}>
          <View style={s.modalHeader}>
            <Text style={s.modalTitle}>Select Category</Text>
            <Pressable onPress={() => setShowCategoryPicker(false)}><Text style={s.modalClose}>Close</Text></Pressable>
          </View>
          <ScrollView>
            {CATEGORIES.map((cat) => (
              <Pressable key={cat} onPress={() => { setCategory(cat); setShowCategoryPicker(false); }} style={[s.pickerItem, category === cat && s.pickerItemActive]}>
                <Text style={s.pickerItemTitle}>{cat}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>

      <Modal visible={showUnitPicker} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowUnitPicker(false)}>
        <View style={[s.modalScreen, { paddingTop: Platform.OS === 'ios' ? 0 : insets.top }]}>
          <View style={s.modalHeader}>
            <Text style={s.modalTitle}>Select Unit</Text>
            <Pressable onPress={() => setShowUnitPicker(false)}><Text style={s.modalClose}>Close</Text></Pressable>
          </View>
          <ScrollView>
            <View style={s.gridWrap}>
              {DEFAULT_UNITS.map((u) => (
                <Pressable key={u.name} onPress={() => { setUnit(`${u.name} (${u.shortName})`); setShowUnitPicker(false); }} style={[s.unitCard, unit.startsWith(u.name) && s.unitCardActive]}>
                  <Text style={s.unitCardTitle}>{u.name}</Text>
                  <Text style={s.unitCardSub}>{u.shortName}</Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  headerRight: { padding: 4 },
  tabsWrap: { paddingHorizontal: 16, paddingTop: 12, backgroundColor: '#f9fafb' },
  tabsRow: { flexDirection: 'row', backgroundColor: '#e5e7eb', borderRadius: 8, padding: 4 },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  tabBtnActive: { backgroundColor: '#ffffff', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  tabTxt: { fontSize: 12, fontWeight: '500', color: '#6b7280' },
  tabTxtActive: { color: '#111827', fontWeight: '600' },
  scroll: { padding: 16, paddingBottom: 120 },
  section: { flex: 1 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 6 },
  input: { height: 44, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, paddingHorizontal: 12, fontSize: 14, color: '#111827' },
  selectBtn: { height: 44, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, paddingHorizontal: 12, justifyContent: 'center' },
  selectTxt: { fontSize: 14, color: '#111827' },
  row: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  inputCol: { flex: 1 },
  switchCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 16 },
  switchTextCol: { flex: 1 },
  switchTitle: { fontSize: 14, fontWeight: '500', color: '#374151' },
  switchDesc: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  photoWrap: { alignItems: 'center', marginVertical: 24 },
  photoBox: { width: 96, height: 96, borderRadius: 16, backgroundColor: '#f3f4f6', borderWidth: 2, borderColor: '#d1d5db', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  photoLabel: { fontSize: 12, color: '#6b7280', marginTop: 8 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#ffffff', paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  saveBtn: { backgroundColor: '#059669', height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  saveBtnDisabled: { backgroundColor: '#9ca3af', opacity: 0.7 },
  saveBtnTxt: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  modalScreen: { flex: 1, backgroundColor: '#f9fafb' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  modalTitle: { fontSize: 18, fontWeight: '600' },
  modalClose: { fontSize: 14, color: '#059669', fontWeight: '500' },
  pickerItem: { backgroundColor: '#ffffff', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  pickerItemActive: { backgroundColor: '#ecfdf5', borderLeftWidth: 4, borderLeftColor: '#10b981' },
  pickerItemTitle: { fontSize: 14, fontWeight: '500', color: '#111827' },
  gridWrap: { flexDirection: 'row', flexWrap: 'wrap', padding: 16, gap: 12 },
  unitCard: { width: '48%', backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12 },
  unitCardActive: { backgroundColor: '#ecfdf5', borderColor: '#10b981' },
  unitCardTitle: { fontSize: 14, fontWeight: '500', color: '#111827' },
  unitCardSub: { fontSize: 12, color: '#6b7280', marginTop: 4 },
});
