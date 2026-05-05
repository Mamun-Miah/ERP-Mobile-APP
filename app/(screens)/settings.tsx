import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Switch, Alert, Modal } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Languages, ChevronRight, Check, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { useTranslation } from '../../lib/i18n';
import type { Language } from '../../lib/i18n';

interface SettingOption {
  value: string;
  label: string;
}

interface SettingBase {
  key: string;
  label: string;
  labelBn?: string;
  description?: string;
  descriptionBn?: string;
}

interface SettingToggle extends SettingBase {
  type: 'toggle';
  defaultValue: boolean;
}

interface SettingSelect extends SettingBase {
  type: 'select';
  options: SettingOption[];
  defaultValue: string;
}

type Setting = SettingToggle | SettingSelect;

interface SettingSection {
  title: string;
  titleBn?: string;
  settings: Setting[];
}

const SETTING_SECTIONS: SettingSection[] = [
  {
    title: 'Transaction Settings',
    titleBn: 'লেনদেন সেটিংস',
    settings: [
      { key: 'auto_invoice', type: 'toggle', label: 'Auto-generate invoice number', labelBn: 'স্বয়ংক্রিয় ইনভয়েস নম্বর', defaultValue: true },
      {
        key: 'default_payment',
        type: 'select',
        label: 'Default payment mode',
        labelBn: 'ডিফল্ট পেমেন্ট মোড',
        options: [
          { value: 'cash', label: 'Cash' },
          { value: 'bank', label: 'Bank' },
        ],
        defaultValue: 'cash',
      },
      { key: 'negative_stock', type: 'toggle', label: 'Allow negative stock', labelBn: 'নেগেটিভ স্টক অনুমোদন', defaultValue: false, description: 'Allow selling items even when out of stock' },
      { key: 'enable_paisa', type: 'toggle', label: 'Enable paisa', labelBn: 'পয়সা সক্রিয় করুন', defaultValue: false, description: 'Show amounts with decimal (paisa)' },
    ],
  },
  {
    title: 'App Settings',
    titleBn: 'অ্যাপ সেটিংস',
    settings: [
      {
        key: 'language',
        type: 'select',
        label: 'Language',
        labelBn: 'ভাষা',
        options: [
          { value: 'en', label: 'English' },
          { value: 'bn', label: 'বাংলা (Bengali)' },
        ],
        defaultValue: 'en',
      },
      {
        key: 'theme',
        type: 'select',
        label: 'Theme',
        labelBn: 'থিম',
        options: [
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
          { value: 'system', label: 'System' },
        ],
        defaultValue: 'system',
      },
    ],
  },
];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { t, lang } = useTranslation();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const currentLang = useAppStore((s) => s.language);
  const setThemeStore = useAppStore((s) => s.setTheme);
  const themeStore = useAppStore((s) => s.theme);

  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    SETTING_SECTIONS.forEach(s => s.settings.forEach(set => {
      if (set.type === 'toggle') initial[set.key] = set.defaultValue;
    }));
    return initial;
  });

  const [selectStates, setSelectStates] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    SETTING_SECTIONS.forEach(s => s.settings.forEach(set => {
      if (set.type === 'select') {
        if (set.key === 'language') initial[set.key] = currentLang;
        else if (set.key === 'theme') initial[set.key] = themeStore;
        else initial[set.key] = set.defaultValue;
      }
    }));
    return initial;
  });

  const [activeSelect, setActiveSelect] = useState<{ key: string; options: SettingOption[] } | null>(null);

  const handleToggle = (key: string, val: boolean) => setToggleStates(prev => ({ ...prev, [key]: val }));

  const handleSelect = (key: string, val: string) => {
    setSelectStates(prev => ({ ...prev, [key]: val }));
    if (key === 'language') setLanguage(val as Language);
    if (key === 'theme') setThemeStore(val as any);
    setActiveSelect(null);
  };

  return (
    <View style={s.screen}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={s.backBtn}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={s.headerTitle}>{t('settings')}</Text>
      </View>

      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.langBanner}>
          <View style={s.langIconBox}><Languages size={20} color="#059669" /></View>
          <View style={s.langInfo}>
            <Text style={s.langTitle}>{t('language')}</Text>
            <Text style={s.langSub}>{lang === 'bn' ? 'বাংলায় অ্যাপ ব্যবহার করুন' : 'Use the app in your preferred language'}</Text>
          </View>
          <View style={s.langToggle}>
            <Pressable style={[s.langBtn, currentLang === 'en' && s.langBtnAct]} onPress={() => handleSelect('language', 'en')}>
              <Text style={[s.langBtnTxt, currentLang === 'en' && s.langBtnTxtAct]}>EN</Text>
            </Pressable>
            <Pressable style={[s.langBtn, currentLang === 'bn' && s.langBtnAct]} onPress={() => handleSelect('language', 'bn')}>
              <Text style={[s.langBtnTxt, currentLang === 'bn' && s.langBtnTxtAct]}>বাংলা</Text>
            </Pressable>
          </View>
        </View>

        {SETTING_SECTIONS.map((section, sIdx) => (
          <View key={sIdx} style={s.section}>
            <Text style={s.secTitle}>{lang === 'bn' && section.titleBn ? section.titleBn : section.title}</Text>
            <View style={s.card}>
              {section.settings.map((setting, iIdx) => (
                <View key={setting.key}>
                  <View style={s.item}>
                    <View style={s.itemInfo}>
                      <Text style={s.itemLabel}>{lang === 'bn' && setting.labelBn ? setting.labelBn : setting.label}</Text>
                      {(setting.description || (lang === 'bn' && setting.descriptionBn)) && (
                        <Text style={s.itemDesc}>{lang === 'bn' && setting.descriptionBn ? setting.descriptionBn : setting.description}</Text>
                      )}
                    </View>
                    {setting.type === 'toggle' ? (
                      <Switch
                        value={toggleStates[setting.key]}
                        onValueChange={(val) => handleToggle(setting.key, val)}
                        trackColor={{ false: '#e5e7eb', true: '#10b981' }}
                        thumbColor="#ffffff"
                      />
                    ) : (
                      <Pressable style={s.selectBtn} onPress={() => setActiveSelect({ key: setting.key, options: setting.options })}>
                        <Text style={s.selectVal}>{setting.options.find(o => o.value === selectStates[setting.key])?.label}</Text>
                        <ChevronRight size={14} color="#9ca3af" />
                      </Pressable>
                    )}
                  </View>
                  {iIdx < section.settings.length - 1 && <View style={s.divider} />}
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal visible={!!activeSelect} transparent animationType="slide">
        <View style={s.modalOverlay}>
          <View style={[s.modalContent, { paddingBottom: Math.max(insets.bottom, 24) }]}>
            <View style={s.mHeader}>
              <Text style={s.mTitle}>Select Option</Text>
              <Pressable onPress={() => setActiveSelect(null)} style={s.mClose}><X size={20} color="#6b7280" /></Pressable>
            </View>
            <View style={s.mList}>
              {activeSelect?.options.map(opt => (
                <Pressable key={opt.value} style={s.mItem} onPress={() => handleSelect(activeSelect.key, opt.value)}>
                  <Text style={[s.mItemTxt, selectStates[activeSelect.key] === opt.value && s.mItemTxtAct]}>{opt.label}</Text>
                  {selectStates[activeSelect.key] === opt.value && <Check size={18} color="#10b981" />}
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  backBtn: { padding: 4, marginRight: 8, marginLeft: -4 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  scroll: { paddingBottom: 40 },
  langBanner: { margin: 16, backgroundColor: '#f0fdf4', borderWidth: 1, borderColor: '#d1fae5', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  langIconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#d1fae5', alignItems: 'center', justifyContent: 'center' },
  langInfo: { flex: 1 },
  langTitle: { fontSize: 14, fontWeight: '700', color: '#065f46' },
  langSub: { fontSize: 11, color: '#059669', marginTop: 2 },
  langToggle: { flexDirection: 'row', backgroundColor: '#ffffff', borderRadius: 20, padding: 2, borderWidth: 1, borderColor: '#d1fae5' },
  langBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 16 },
  langBtnAct: { backgroundColor: '#10b981' },
  langBtnTxt: { fontSize: 10, fontWeight: '600', color: '#6b7280' },
  langBtnTxtAct: { color: '#ffffff' },
  section: { marginBottom: 24 },
  secTitle: { fontSize: 12, fontWeight: '600', color: '#9ca3af', textTransform: 'uppercase', paddingHorizontal: 16, marginBottom: 8, letterSpacing: 1 },
  card: { backgroundColor: '#ffffff', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#f3f4f6' },
  item: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  itemInfo: { flex: 1 },
  itemLabel: { fontSize: 14, fontWeight: '500', color: '#111827' },
  itemDesc: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#f9fafb', marginLeft: 16 },
  selectBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#f9fafb', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#f3f4f6' },
  selectVal: { fontSize: 12, fontWeight: '500', color: '#4b5563' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  mHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  mTitle: { fontSize: 18, fontWeight: '600', color: '#111827' },
  mClose: { padding: 4 },
  mList: { padding: 8 },
  mItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 12 },
  mItemTxt: { fontSize: 16, color: '#1f2937' },
  mItemTxtAct: { color: '#10b981', fontWeight: '600' },
});
