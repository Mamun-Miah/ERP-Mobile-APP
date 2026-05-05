import { useState, useEffect, useCallback, useRef } from 'react';
import {
  View, Text, TextInput, Pressable,
  ActivityIndicator, StyleSheet, Animated, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { Colors, Typography } from '../../lib/theme';

const RESEND_TIMEOUT = 60;
const OTP_LENGTH = 6;

export default function OTPScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const phoneNumber = useAppStore((s) => s.phoneNumber);
  const isRegistering = useAppStore((s) => s.isRegistering);
  const setAuth = useAppStore((s) => s.setAuth);
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [countdown, setCountdown] = useState(RESEND_TIMEOUT);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(contentOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.timing(contentY, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  const maskedPhone = phoneNumber
    ? (() => {
        const digits = phoneNumber.replace(/\D/g, '');
        const last3 = digits.slice(-3);
        return `+880 ***-***${last3}`;
      })()
    : '+880 ***-****';

  const handleVerify = useCallback(() => {
    const otp = otpDigits.join('');
    if (otp.length !== OTP_LENGTH) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      setTimeout(() => {
        if (isRegistering) {
          router.push('/(auth)/create-account');
        } else {
          // Mock login success by setting auth with mock data
          setAuth(
            { id: `user_${Date.now()}`, phone: phoneNumber || '+8801700000000', name: 'Existing User' },
            { id: `biz_${Date.now()}`, name: 'My Business', category: 'General Stores / Kirana', currency: 'BDT', timezone: 'Asia/Dhaka' }
          );
          router.replace('/(tabs)');
        }
      }, 600);
    }, 1200);
  }, [otpDigits, router]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((p) => p - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  useEffect(() => {
    const allFilled = otpDigits.every((d) => d !== '');
    if (allFilled && !isVerifying && !isVerified) {
      const t = setTimeout(handleVerify, 0);
      return () => clearTimeout(t);
    }
  }, [otpDigits, isVerifying, isVerified, handleVerify]);

  const handleDigitChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const newDigits = [...otpDigits];
    newDigits[index] = digit;
    setOtpDigits(newDigits);
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && otpDigits[index] === '' && index > 0) {
      const newDigits = [...otpDigits];
      newDigits[index - 1] = '';
      setOtpDigits(newDigits);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setCountdown(RESEND_TIMEOUT);
    setOtpDigits(Array(OTP_LENGTH).fill(''));
    setIsVerified(false);
    setTimeout(() => inputRefs.current[0]?.focus(), 100);
  };

  const formatCountdown = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const filledCount = otpDigits.filter((d) => d !== '').length;

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Pressable
        onPress={() => router.back()}
        style={[s.backBtn, { paddingTop: insets.top + 12 }]}
        hitSlop={8}
      >
        <Text style={s.backArrow}>←</Text>
        <Text style={s.backLabel}>Verify OTP</Text>
      </Pressable>

      <ScrollView
        contentContainerStyle={[s.content, { paddingBottom: insets.bottom + 32 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Icon */}
        <View style={s.iconBox}>
          <Text style={isVerified ? s.iconVerified : s.iconDefault}>
            {isVerified ? '✅' : '🔐'}
          </Text>
        </View>

        <Text style={s.heading}>Verify OTP</Text>
        <Text style={s.subheading}>
          We sent a code to{' '}
          <Text style={s.phoneHighlight}>{maskedPhone}</Text>
        </Text>

        {/* OTP Digits */}
        <View style={s.otpRow}>
          {Array.from({ length: OTP_LENGTH }, (_, index) => {
            const isFilled = otpDigits[index] !== '';
            const isCurrent = !isFilled && index === filledCount;
            const showSeparator = index === 2;

            return (
              <View key={index} style={s.digitWrapper}>
                <TextInput
                  ref={(el) => { inputRefs.current[index] = el; }}
                  style={[
                    s.digitInput,
                    isFilled && s.digitFilled,
                    isCurrent && s.digitCurrent,
                    isVerified && s.digitVerified,
                    isVerifying && s.digitDisabled,
                  ]}
                  value={otpDigits[index]}
                  onChangeText={(v) => handleDigitChange(index, v)}
                  onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
                  keyboardType="number-pad"
                  maxLength={1}
                  editable={!isVerifying && !isVerified}
                  autoFocus={index === 0}
                  textAlign="center"
                  selectTextOnFocus
                />
                {showSeparator && (
                  <View style={s.separator}>
                    <View style={s.separatorDot} />
                    <View style={s.separatorDot} />
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {/* Status messages */}
        {isVerifying && (
          <View style={s.statusRow}>
            <ActivityIndicator color="#059669" size="small" />
            <Text style={s.verifyingText}>Verifying...</Text>
          </View>
        )}
        {isVerified && (
          <Text style={s.successText}>✓ Verified successfully!</Text>
        )}

        {/* Verify button */}
        {!isVerifying && !isVerified && (
          <Pressable
            onPress={handleVerify}
            disabled={filledCount < OTP_LENGTH}
            style={({ pressed }) => [
              s.ctaButton,
              filledCount >= OTP_LENGTH ? s.ctaActive : s.ctaDisabled,
              pressed && filledCount >= OTP_LENGTH && s.ctaPressed,
            ]}
          >
            <Text style={[s.ctaText, filledCount < OTP_LENGTH && s.ctaTextDisabled]}>
              Verify & Continue
            </Text>
          </Pressable>
        )}

        {/* Resend */}
        <View style={s.resendRow}>
          {countdown > 0 ? (
            <Text style={s.resendCountdown}>
              Didn't get the code?{' '}
              <Text style={s.countdownText}>{formatCountdown(countdown)}</Text>
            </Text>
          ) : (
            <Pressable onPress={handleResend} style={({ pressed }) => pressed && { opacity: 0.7 }}>
              <Text style={s.resendLink}>↺  Resend Code</Text>
            </Pressable>
          )}
        </View>

        <Text style={s.helpText}>OTP is valid for 5 minutes. Check your SMS inbox.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.cream },
  backBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8, gap: 10 },
  backArrow: { fontSize: 22, color: Colors.ink },
  backLabel: { ...Typography.sectionHeader, color: Colors.ink },
  content: { paddingHorizontal: 24, paddingTop: 32, alignItems: 'center' },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(15, 61, 46, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  iconDefault: { fontSize: 36 },
  iconVerified: { fontSize: 36 },
  heading: { ...Typography.hero, fontSize: 26 },
  subheading: { ...Typography.body, color: Colors.inkMuted, textAlign: 'center', marginTop: 8 },
  phoneHighlight: { fontWeight: '600', color: Colors.ink },
  otpRow: { flexDirection: 'row', gap: 8, marginTop: 36, alignItems: 'center' },
  digitWrapper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  digitInput: {
    width: 48,
    height: 58,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.paper,
    backgroundColor: Colors.paper,
    fontSize: 22,
    fontWeight: '700',
    color: Colors.ink,
    textAlign: 'center',
    fontFamily: 'Inter_700Bold',
  },
  digitFilled: { borderColor: Colors.forest, backgroundColor: 'rgba(15, 61, 46, 0.05)' },
  digitCurrent: { borderColor: Colors.forest, backgroundColor: Colors.cream, shadowColor: Colors.forest, shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  digitVerified: { borderColor: Colors.mint, backgroundColor: 'rgba(47, 143, 110, 0.1)', color: Colors.mint },
  digitDisabled: { opacity: 0.6 },
  separator: { gap: 4 },
  separatorDot: { width: 5, height: 5, borderRadius: 9, backgroundColor: Colors.paper },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 24 },
  verifyingText: { ...Typography.body, fontFamily: 'Inter_500Medium', color: Colors.forest },
  successText: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.mint, marginTop: 24 },
  ctaButton: {
    marginTop: 32,
    width: '100%',
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaActive: { backgroundColor: Colors.forest, shadowColor: Colors.forest, shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 6 },
  ctaDisabled: { backgroundColor: Colors.paper },
  ctaPressed: { opacity: 0.88, transform: [{ scale: 0.98 }] },
  ctaText: { ...Typography.body, fontFamily: 'Inter_600SemiBold', color: Colors.cream },
  ctaTextDisabled: { color: Colors.inkMuted },
  resendRow: { marginTop: 24 },
  resendCountdown: { ...Typography.labelMini, color: Colors.inkMuted },
  countdownText: { fontWeight: '500', color: Colors.ink },
  resendLink: { ...Typography.labelMini, fontFamily: 'Inter_500Medium', color: Colors.forest },
  helpText: { ...Typography.labelMini, color: Colors.inkMuted, textAlign: 'center', marginTop: 16 },
});
