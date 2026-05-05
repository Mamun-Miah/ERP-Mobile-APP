/**
 * Forest & Cream Theme - Color Palette and Typography
 * Premium theme for financial tracking app
 */

import { Platform } from 'react-native';

// Semantic color palette
export const Colors = {
  forest: '#0F3D2E',
  cream: '#FAF7F0',
  amber: '#E8A33D',
  rose: '#C4543A',
  mint: '#2F8F6E',
  ink: '#0E1A14',
  inkMuted: '#7A8A82',
  paper: '#F4EFE3',
};

// Theme colors with light/dark mode support
export const ThemeColors = {
  light: {
    primary: Colors.forest,
    background: Colors.cream,
    surface: Colors.paper,
    text: Colors.ink,
    textSecondary: Colors.inkMuted,
    accent: Colors.amber,
    success: Colors.mint,
    destructive: Colors.rose,
    tint: Colors.forest,
    icon: Colors.inkMuted,
    tabIconDefault: Colors.inkMuted,
    tabIconSelected: Colors.forest,
  },
  dark: {
    primary: Colors.mint,
    background: '#0E1A14',
    surface: '#1A2B23',
    text: Colors.cream,
    textSecondary: '#8A9A92',
    accent: Colors.amber,
    success: Colors.mint,
    destructive: Colors.rose,
    tint: Colors.mint,
    icon: '#8A9A92',
    tabIconDefault: '#8A9A92',
    tabIconSelected: Colors.mint,
  },
};

// Typography - Inter font family
export const Fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

// Text styles with sizes and letter spacing
export const TextStyles = {
  heroHeading: {
    fontSize: 32,
    fontWeight: '700' as const,
    fontFamily: Fonts.bold,
    letterSpacing: -0.7,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '700' as const,
    fontFamily: Fonts.bold,
    letterSpacing: 0,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700' as const,
    fontFamily: Fonts.bold,
    letterSpacing: -0.3,
  },
  bodyText: {
    fontSize: 15,
    fontWeight: '400' as const,
    fontFamily: Fonts.regular,
    letterSpacing: 0,
  },
  profitLoss: {
    fontSize: 13,
    fontWeight: '600' as const,
    fontFamily: Fonts.semiBold,
    letterSpacing: 0,
  },
  labelsMini: {
    fontSize: 11,
    fontWeight: '500' as const,
    fontFamily: Fonts.medium,
    letterSpacing: 0.3,
  },
  overlineLabel: {
    fontSize: 10,
    fontWeight: '700' as const,
    fontFamily: Fonts.bold,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },
};

// Semantic colors for financial tracking
export const SemanticColors = {
  payable: Colors.rose,
  receivable: Colors.mint,
  profit: Colors.mint,
  loss: Colors.rose,
  highlight: Colors.amber,
  destructive: Colors.rose,
  success: Colors.mint,
};
