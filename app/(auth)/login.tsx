import { useState, useRef, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { Colors, Typography } from '../../lib/theme';

const BENEFITS = [
  { emoji: '⚡', title: 'Smart Invoicing', desc: 'Create & track invoices instantly' },
  { emoji: '📊', title: 'Business Insights', desc: 'Real-time profit & loss analytics' },
  { emoji: '🛡️', title: 'Secure Data', desc: 'Bank-grade encryption for your data' },
];

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const setPhoneNumber = useAppStore((s) => s.setPhoneNumber);
  const [phone, setPhone] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(true);

  const headerOpacity = useRef(new Animated.Value(0)).current;
  const headerY = useRef(new Animated.Value(-20)).current;
  const cardsOpacity = useRef(new Animated.Value(0)).current;
  const formOpacity = useRef(new Animated.Value(0)).current;
  const formY = useRef(new Animated.Value(20)).current;
  const footerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(100, [
      Animated.parallel([
        Animated.timing(headerOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(headerY, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
      Animated.timing(cardsOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(formOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(formY, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
      Animated.timing(footerOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const isPhoneValid = phone.trim().length >= 10;

  const handleContinue = () => {
    if (!isPhoneValid) return;
    const fullPhone = `+880${phone.trim()}`;
    setPhoneNumber(fullPhone, isRegisterMode);
    router.push('/(auth)/otp');
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Subtle background circles */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View style={[styles.bgCircle, { top: -50, right: -50, width: 200, height: 200, backgroundColor: 'rgba(15, 61, 46, 0.05)' }]} />
        <View style={[styles.bgCircle, { top: '35%', left: -40, width: 160, height: 160, backgroundColor: 'rgba(15, 61, 46, 0.03)' }]} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: Math.max(insets.bottom + 16, 32) }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header */}
        <Animated.View style={[styles.hero, { paddingTop: insets.top + 32 }, { opacity: headerOpacity, transform: [{ translateY: headerY }] }]}>
          <View style={styles.logoBox}>
            <Text style={styles.logoEmoji}>📖</Text>
          </View>
          <Text style={styles.title}>Welcome to HelloKhata</Text>
          <Text style={styles.subtitle}>Sign in to manage your business</Text>
          
          {/* Mode Toggle */}
          <View style={styles.toggleRow}>
            <Pressable
              onPress={() => setIsRegisterMode(true)}
              style={[styles.toggleBtn, isRegisterMode && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleTxt, isRegisterMode && styles.toggleTxtActive]}>Register</Text>
            </Pressable>
            <Pressable
              onPress={() => setIsRegisterMode(false)}
              style={[styles.toggleBtn, !isRegisterMode && styles.toggleBtnActive]}
            >
              <Text style={[styles.toggleTxt, !isRegisterMode && styles.toggleTxtActive]}>Login</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Benefit Cards */}
        <Animated.View style={[styles.benefitRow, { opacity: cardsOpacity }]}>
          {BENEFITS.map((b, i) => (
            <View key={i} style={styles.benefitCard}>
              <View style={styles.benefitIcon}>
                <Text style={styles.benefitEmoji}>{b.emoji}</Text>
              </View>
              <Text style={styles.benefitTitle}>{b.title}</Text>
              <Text style={styles.benefitDesc}>{b.desc}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Phone Input */}
        <Animated.View style={[styles.formSection, { opacity: formOpacity, transform: [{ translateY: formY }] }]}>
          <Text style={styles.inputLabel}>Phone Number</Text>
          <View style={[styles.inputWrapper, isFocused && styles.inputWrapperFocused]}>
            {/* BD Flag prefix */}
            <View style={styles.prefix}>
              <Text style={styles.flag}>🇧🇩</Text>
              <Text style={styles.countryCode}>+880</Text>
              <View style={styles.prefixDivider} />
            </View>
            <TextInput
              style={styles.textInput}
              placeholder="1XXXXXXXXX"
              placeholderTextColor="#9ca3af"
              value={phone}
              onChangeText={(t) => setPhone(t.replace(/\D/g, ''))}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              keyboardType="phone-pad"
              maxLength={11}
              returnKeyType="done"
              onSubmitEditing={handleContinue}
            />
          </View>
          <Text style={[styles.digitCount, phone.length >= 10 && styles.digitCountValid]}>
            {phone.length}/10 digits
          </Text>

          <Pressable
            onPress={handleContinue}
            disabled={!isPhoneValid}
            style={({ pressed }) => [
              styles.ctaButton,
              isPhoneValid ? styles.ctaActive : styles.ctaDisabled,
              pressed && isPhoneValid && styles.ctaPressed,
            ]}
          >
            <Text style={[styles.ctaText, !isPhoneValid && styles.ctaTextDisabled]}>
              {isPhoneValid ? 'Continue' : 'Enter Phone Number'}
            </Text>
          </Pressable>
        </Animated.View>

        {/* Footer */}
        <Animated.View style={[styles.footer, { opacity: footerOpacity }]}>
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>SECURED BY SSL</Text>
            <View style={styles.dividerLine} />
          </View>
          <Text style={styles.termsText}>
            By continuing, you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {' & '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  scroll: { paddingBottom: 32 },
  bgCircle: { position: 'absolute', borderRadius: 999 },
  hero: { alignItems: 'center', paddingHorizontal: 24, paddingBottom: 24 },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: Colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: Colors.forest,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  logoEmoji: { fontSize: 30 },
  title: { ...Typography.hero, textAlign: 'center' },
  subtitle: { ...Typography.body, color: Colors.inkMuted, textAlign: 'center', marginTop: 6 },
  toggleRow: { flexDirection: 'row', backgroundColor: Colors.paper, borderRadius: 12, padding: 4, marginTop: 24, width: '100%' },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 8 },
  toggleBtnActive: { backgroundColor: Colors.cream, shadowColor: Colors.ink, shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  toggleTxt: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.inkMuted },
  toggleTxtActive: { color: Colors.forest },
  benefitRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10, paddingBottom: 20 },
  benefitCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.paper,
    borderRadius: 14,
    padding: 14,
    gap: 6,
  },
  benefitIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(15, 61, 46, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitEmoji: { fontSize: 18 },
  benefitTitle: { ...Typography.overline, fontSize: 10, letterSpacing: 0.5, textAlign: 'center' },
  benefitDesc: { ...Typography.labelMini, fontSize: 9, color: Colors.inkMuted, textAlign: 'center', lineHeight: 13 },
  formSection: { paddingHorizontal: 24, paddingTop: 16 },
  inputLabel: { ...Typography.body, fontFamily: 'Inter_500Medium', marginBottom: 8 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderWidth: 1.5,
    borderColor: Colors.paper,
    borderRadius: 14,
    backgroundColor: Colors.paper,
    overflow: 'hidden',
  },
  inputWrapperFocused: {
    borderColor: Colors.forest,
    backgroundColor: Colors.cream,
    shadowColor: Colors.forest,
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  prefix: { flexDirection: 'row', alignItems: 'center', paddingLeft: 12, gap: 6 },
  flag: { fontSize: 18 },
  countryCode: { ...Typography.body, fontFamily: 'Inter_500Medium', color: Colors.inkMuted },
  prefixDivider: { width: 1, height: 24, backgroundColor: Colors.paper, marginLeft: 8 },
  textInput: { flex: 1, paddingHorizontal: 12, ...Typography.body, fontFamily: 'Inter_500Medium' },
  digitCount: { alignSelf: 'flex-end', marginTop: 6, ...Typography.labelMini, color: Colors.inkMuted },
  digitCountValid: { color: Colors.mint },
  ctaButton: {
    marginTop: 24,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  ctaActive: {
    backgroundColor: Colors.forest,
    shadowColor: Colors.forest,
    shadowOpacity: 0.3,
    elevation: 6,
  },
  ctaDisabled: { backgroundColor: Colors.paper, shadowOpacity: 0, elevation: 0 },
  ctaPressed: { opacity: 0.88, transform: [{ scale: 0.98 }] },
  ctaText: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.cream },
  ctaTextDisabled: { color: Colors.inkMuted },
  footer: { paddingHorizontal: 24, paddingTop: 28 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.paper },
  dividerText: { ...Typography.overline, fontSize: 8, color: Colors.inkMuted, letterSpacing: 1 },
  termsText: { textAlign: 'center', ...Typography.labelMini, color: Colors.inkMuted, lineHeight: 18 },
  termsLink: { fontWeight: '500', color: Colors.forest },
});
