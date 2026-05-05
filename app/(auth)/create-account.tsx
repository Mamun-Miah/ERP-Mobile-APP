import { useState, useMemo } from 'react';
import {
  View, Text, TextInput, Pressable, ScrollView,
  ActivityIndicator, StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { CATEGORY_ICONS } from '../../lib/constants';
import { Colors, Typography } from '../../lib/theme';
import { User, Building2, MapPin, Mail, Tag, ChevronLeft, Camera } from 'lucide-react-native';

const STEPS = ['Profile', 'Business', 'Category'];
const SUGGESTIONS: Record<string, string[]> = {
  'Agriculture': ['Green Field Agro', 'Farm Fresh BD'],
  'Bakery': ['Sweet Bite Bakery', 'Golden Crust'],
  'Clothing': ['Trendy Threads', 'Fashion Hub'],
  'Electronics': ['TechZone BD', 'Digital Mart'],
  'Restaurant and Cafe': ['Cafe Delight', 'Spice Kitchen'],
};

export default function CreateAccountScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { 
    setAuth, selectedCategory, phoneNumber, 
    userName, businessName, businessAddress, businessEmail,
    setUserName, setBusinessName, setBusinessAddress, setBusinessEmail 
  } = useAppStore();
  const [isCreating, setIsCreating] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [step, setStep] = useState(0);

  const isFormValid = !!(userName.trim() && businessName.trim() && selectedCategory);
  
  const suggestions = useMemo(() =>
    selectedCategory ? (SUGGESTIONS[selectedCategory] || [`${selectedCategory} Pro`, `${selectedCategory} Hub`]) : []
  , [selectedCategory]);

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else handleContinue();
  };

  const handleContinue = () => {
    if (!isFormValid) return;
    setIsCreating(true);
    setTimeout(() => {
      setAuth(
        { 
          id: `user_${Date.now()}`, 
          phone: phoneNumber || '+8801700000000', 
          name: userName.trim(),
          email: businessEmail.trim() || undefined
        },
        { 
          id: `biz_${Date.now()}`, 
          name: businessName.trim(), 
          category: selectedCategory, 
          currency: 'BDT', 
          timezone: 'Asia/Dhaka',
          address: businessAddress.trim() || undefined
        },
      );
      // Reset flow data
      setUserName(''); setBusinessName(''); setBusinessAddress(''); setBusinessEmail('');
      router.replace('/(tabs)');
    }, 1200);
  };

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={[s.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => step > 0 ? setStep(step - 1) : router.back()} hitSlop={8}>
          <ChevronLeft size={24} color={Colors.ink} />
        </Pressable>
        <Text style={s.headerTitle}>Create Account</Text>
      </View>

      {/* Steps */}
      <View style={s.stepRow}>
        {STEPS.map((stepTitle, i) => {
          const done = i < step; const active = i === step;
          return (
            <View key={stepTitle} style={s.stepItem}>
              <View style={[s.dot, done && s.dotDone, active && s.dotActive]}>
                <Text style={[s.dotTxt, (done || active) && s.dotTxtActive]}>{done ? '✓' : i + 1}</Text>
              </View>
              {active && <Text style={[s.stepLbl, active && s.stepLblActive]}>{stepTitle}</Text>}
              {i < STEPS.length - 1 && <View style={[s.line, i < step && s.lineDone]} />}
            </View>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: insets.bottom + 40 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {step === 0 && (
          <View style={s.fadeContent}>
            <Text style={s.title}>Tell us about yourself</Text>
            <Text style={s.subtitle}>Enter your name and email to get started</Text>

            <View style={s.avatarWrap}>
              <View style={s.avatar}>
                {userName.trim() ? (
                  <Text style={s.avatarInitial}>{userName.trim()[0].toUpperCase()}</Text>
                ) : (
                  <User size={40} color={Colors.mint} />
                )}
              </View>
              <View style={s.cameraBtn}><Camera size={14} color={Colors.cream} /></View>
            </View>

            <Text style={s.label}>Your Full Name</Text>
            <View style={[s.inputWrap, focused === 'name' && s.inputFocused, userName.trim() && s.inputFilled]}>
              <User size={18} color={focused === 'name' ? Colors.forest : Colors.inkMuted} />
              <TextInput
                style={s.textInput}
                placeholder="Enter your full name"
                placeholderTextColor={Colors.inkMuted}
                value={userName}
                onChangeText={setUserName}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
              />
            </View>

            <Text style={[s.label, { marginTop: 20 }]}>Email Address (Optional)</Text>
            <View style={[s.inputWrap, focused === 'email' && s.inputFocused, businessEmail.trim() && s.inputFilled]}>
              <Mail size={18} color={focused === 'email' ? Colors.forest : Colors.inkMuted} />
              <TextInput
                style={s.textInput}
                placeholder="you@example.com"
                placeholderTextColor={Colors.inkMuted}
                value={businessEmail}
                onChangeText={setBusinessEmail}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>
        )}

        {step === 1 && (
          <View style={s.fadeContent}>
            <Text style={s.title}>Your Business Details</Text>
            <Text style={s.subtitle}>What should we call your business?</Text>

            <Text style={[s.label, { marginTop: 24 }]}>Business Name</Text>
            <View style={[s.inputWrap, focused === 'biz' && s.inputFocused, businessName.trim() && s.inputFilled]}>
              <Building2 size={18} color={focused === 'biz' ? Colors.forest : Colors.inkMuted} />
              <TextInput
                style={s.textInput}
                placeholder="Enter business name"
                placeholderTextColor={Colors.inkMuted}
                value={businessName}
                onChangeText={setBusinessName}
                onFocus={() => { setFocused('biz'); setShowSuggestions(true); }}
                onBlur={() => { setFocused(null); setTimeout(() => setShowSuggestions(false), 200); }}
              />
            </View>
            {showSuggestions && suggestions.length > 0 && (
              <View style={s.chips}>
                {suggestions.map((sg) => (
                  <Pressable key={sg} onPress={() => { setBusinessName(sg); setShowSuggestions(false); }} style={s.chip}>
                    <Text style={s.chipTxt}>{sg}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            <Text style={[s.label, { marginTop: 20 }]}>Business Address (Optional)</Text>
            <View style={[s.inputWrap, focused === 'addr' && s.inputFocused, businessAddress.trim() && s.inputFilled]}>
              <MapPin size={18} color={focused === 'addr' ? Colors.forest : Colors.inkMuted} />
              <TextInput
                style={s.textInput}
                placeholder="Street, City, District"
                placeholderTextColor={Colors.inkMuted}
                value={businessAddress}
                onChangeText={setBusinessAddress}
                onFocus={() => setFocused('addr')}
                onBlur={() => setFocused(null)}
              />
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={s.fadeContent}>
            <Text style={s.title}>One last thing...</Text>
            <Text style={s.subtitle}>Select the category that best fits your business</Text>

            <Text style={[s.label, { marginTop: 24 }]}>Business Category</Text>
            <Pressable 
              onPress={() => router.push('/(auth)/category-picker')} 
              style={[s.inputWrap, selectedCategory && s.inputFilled]}
            >
              <Tag size={18} color={selectedCategory ? Colors.forest : Colors.inkMuted} />
              <Text style={[s.selectTxt, !selectedCategory && s.placeholder]}>
                {selectedCategory ? selectedCategory : 'Choose a business category'}
              </Text>
              <Text style={s.chevron}>›</Text>
            </Pressable>
            
            {selectedCategory && (
              <View style={s.selectedBadge}>
                <Text style={s.badgeIcon}>{CATEGORY_ICONS[selectedCategory] || '📦'}</Text>
                <Text style={s.badgeLabel}>Great choice! We'll tailor the app for {selectedCategory}.</Text>
              </View>
            )}
          </View>
        )}

        {/* CTA */}
        <Pressable
          onPress={handleNext} 
          disabled={(step === 0 && !userName.trim()) || (step === 1 && !businessName.trim()) || (step === 2 && !selectedCategory) || isCreating}
          style={({ pressed }) => [
            s.cta, 
            ((step === 0 && userName.trim()) || (step === 1 && businessName.trim()) || (step === 2 && selectedCategory)) && !isCreating ? s.ctaOn : s.ctaOff, 
            pressed && s.ctaPress
          ]}
        >
          {isCreating
            ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><ActivityIndicator color="#fff" size="small" /><Text style={s.ctaTxt}>Setting up...</Text></View>
            : <Text style={s.ctaTxt}>
                {step === 2 ? 'Get Started' : 'Continue'}
              </Text>
          }
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8, gap: 10 },
  headerTitle: { ...Typography.sectionHeader, color: Colors.ink },
  stepRow: { flexDirection: 'row', paddingHorizontal: 24, paddingTop: 12, paddingBottom: 4, alignItems: 'center' },
  stepItem: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  dot: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.paper, alignItems: 'center', justifyContent: 'center' },
  dotDone: { backgroundColor: Colors.mint },
  dotActive: { backgroundColor: 'rgba(15, 61, 46, 0.1)', borderWidth: 2, borderColor: 'rgba(15, 61, 46, 0.3)' },
  dotTxt: { ...Typography.labelMini, fontSize: 10, fontFamily: 'Inter_700Bold', color: Colors.inkMuted },
  dotTxtActive: { color: Colors.forest },
  stepLbl: { ...Typography.labelMini, fontSize: 10, marginLeft: 8, color: Colors.forest, fontFamily: 'Inter_600SemiBold' },
  stepLblActive: { color: Colors.ink },
  line: { flex: 1, height: 2, backgroundColor: Colors.paper, marginHorizontal: 8 },
  lineDone: { backgroundColor: Colors.mint },
  scroll: { paddingHorizontal: 24, paddingBottom: 40 },
  fadeContent: { flex: 1 },
  title: { ...Typography.hero, marginTop: 24 },
  subtitle: { ...Typography.body, color: Colors.inkMuted, marginTop: 6, lineHeight: 20 },
  avatarWrap: { alignItems: 'center', marginVertical: 32 },
  avatar: { width: 96, height: 96, borderRadius: 32, backgroundColor: 'rgba(47, 143, 110, 0.1)', borderWidth: 2, borderColor: 'rgba(47, 143, 110, 0.2)', alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { fontSize: 36, fontWeight: '700', color: Colors.mint, fontFamily: 'Inter_700Bold' },
  cameraBtn: { position: 'absolute', right: '35%', bottom: -2, width: 32, height: 32, borderRadius: 12, backgroundColor: Colors.forest, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: Colors.cream },
  label: { ...Typography.body, fontFamily: 'Inter_500Medium', marginBottom: 8, color: Colors.ink },
  inputWrap: { flexDirection: 'row', alignItems: 'center', height: 56, borderRadius: 16, borderWidth: 1.5, borderColor: Colors.paper, backgroundColor: Colors.paper, paddingHorizontal: 16, gap: 12 },
  inputFocused: { borderColor: Colors.forest, backgroundColor: Colors.cream, shadowColor: Colors.forest, shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 4 },
  inputFilled: { borderColor: 'rgba(47, 143, 110, 0.3)', backgroundColor: 'rgba(47, 143, 110, 0.05)' },
  textInput: { flex: 1, ...Typography.body, color: Colors.ink, paddingVertical: 0 },
  selectTxt: { ...Typography.body, color: Colors.ink, flex: 1 },
  placeholder: { color: Colors.inkMuted },
  chevron: { fontSize: 24, color: Colors.inkMuted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: Colors.paper, backgroundColor: Colors.cream },
  chipTxt: { ...Typography.labelMini, fontSize: 10, color: Colors.ink, fontFamily: 'Inter_500Medium' },
  selectedBadge: { marginTop: 24, padding: 16, borderRadius: 16, backgroundColor: 'rgba(47, 143, 110, 0.1)', flexDirection: 'row', gap: 12, alignItems: 'center' },
  badgeIcon: { fontSize: 24 },
  badgeLabel: { ...Typography.labelMini, color: Colors.forest, flex: 1, lineHeight: 16 },
  cta: { marginTop: 40, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  ctaOn: { backgroundColor: Colors.forest, shadowColor: Colors.forest, shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 8 },
  ctaOff: { backgroundColor: Colors.paper },
  ctaPress: { opacity: 0.9, transform: [{ scale: 0.98 }] },
  ctaTxt: { ...Typography.body, fontFamily: 'Inter_700Bold', color: Colors.cream },
});
