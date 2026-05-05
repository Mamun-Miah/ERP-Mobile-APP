import { useEffect, useState, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../lib/store';
import { Colors, Typography } from '../../lib/theme';



const PARTICLES = [
  { id: 0, delay: 0, x: 15, y: 25, size: 14 },
  { id: 1, delay: 200, x: 72, y: 18, size: 10 },
  { id: 2, delay: 400, x: 45, y: 65, size: 18 },
  { id: 3, delay: 600, x: 88, y: 42, size: 8 },
  { id: 4, delay: 800, x: 30, y: 80, size: 12 },
  { id: 5, delay: 1000, x: 60, y: 10, size: 16 },
  { id: 6, delay: 1200, x: 8, y: 55, size: 10 },
];

function FloatingParticle({ delay, x, y, size }: { delay: number; x: number; y: number; size: number }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0.5, duration: 1000, useNativeDriver: true }),
          Animated.timing(translateY, { toValue: -30, duration: 2000, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 1000, useNativeDriver: true }),
          Animated.timing(translateY, { toValue: -60, duration: 1000, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(translateY, { toValue: 0, duration: 0, useNativeDriver: true }),
        ]),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          left: `${x}%`,
          top: `${y}%`,
          width: size,
          height: size,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    />
  );
}

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const [progress, setProgress] = useState(0);
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const progressBarOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Logo entrance
    Animated.parallel([
      Animated.timing(logoOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(logoScale, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
    ]).start();

    // Text entrance
    Animated.timing(textOpacity, { toValue: 1, duration: 700, delay: 600, useNativeDriver: true }).start();

    // Progress bar entrance
    Animated.timing(progressBarOpacity, { toValue: 1, duration: 400, delay: 1200, useNativeDriver: true }).start();
  }, []);

  // Progress fill animation
  useEffect(() => {
    const startTime = Date.now();
    const duration = 2000;
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(p);
      if (p >= 100) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Auto-navigate after 2.5s
  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Decorative background blobs (static, RN doesn't do blur easily) */}
      <View style={[styles.blob, { top: -60, left: -60, width: 220, height: 220, backgroundColor: 'rgba(16,185,129,0.15)' }]} />
      <View style={[styles.blob, { bottom: -80, right: -80, width: 280, height: 280, backgroundColor: 'rgba(52,211,153,0.10)' }]} />

      {/* Particles */}
      {PARTICLES.map((p) => (
        <FloatingParticle key={p.id} {...p} />
      ))}

      {/* Logo & Brand */}
      <Animated.View style={[styles.brandContainer, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
        {/* Glow ring */}
        <View style={styles.glowRing} />
        {/* Logo box */}
        <View style={styles.logoBox}>
          <Text style={styles.logoEmoji}>📖</Text>
        </View>
      </Animated.View>

      <Animated.View style={{ opacity: textOpacity, alignItems: 'center', marginTop: 20 }}>
        <Text style={styles.brandName}>HelloKhata</Text>
        <Text style={styles.tagline}>Your Smart Business Assistant</Text>
      </Animated.View>

      {/* Loading dots */}
      <Animated.View style={[styles.dotsRow, { opacity: progressBarOpacity }]}>
        {[0, 1, 2].map((i) => (
          <PulsingDot key={i} delay={i * 200} />
        ))}
      </Animated.View>

      {/* Progress bar */}
      <Animated.View style={[styles.progressWrapper, { opacity: progressBarOpacity }]}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressLabel}>Loading your experience...</Text>
      </Animated.View>
    </View>
  );
}

function PulsingDot({ delay }: { delay: number }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1.5, duration: 400, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0.4, duration: 400, useNativeDriver: true }),
        ]),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return <Animated.View style={[styles.dot, { transform: [{ scale }], opacity }]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.forest,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  particle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(250, 247, 240, 0.12)',
  },
  brandContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 28,
    backgroundColor: 'rgba(250, 247, 240, 0.1)',
    top: -8,
    left: -8,
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: 'rgba(250, 247, 240, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(250, 247, 240, 0.2)',
  },
  logoEmoji: {
    fontSize: 44,
  },
  brandName: {
    ...Typography.hero,
    fontSize: 36,
    color: Colors.cream,
    letterSpacing: -1,
  },
  tagline: {
    ...Typography.body,
    fontSize: 14,
    color: 'rgba(250, 247, 240, 0.7)',
    marginTop: 6,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 48,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(250, 247, 240, 0.6)',
  },
  progressWrapper: {
    position: 'absolute',
    bottom: 48,
    left: 48,
    right: 48,
  },
  progressTrack: {
    height: 4,
    backgroundColor: 'rgba(250, 247, 240, 0.15)',
    borderRadius: 99,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.cream,
    borderRadius: 99,
  },
  progressLabel: {
    textAlign: 'center',
    marginTop: 12,
    ...Typography.labelMini,
    fontSize: 10,
    color: 'rgba(250, 247, 240, 0.5)',
  },
});
