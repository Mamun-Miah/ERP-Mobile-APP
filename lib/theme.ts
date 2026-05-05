import { StyleSheet } from 'react-native';

export const Colors = {
  forest: '#0F3D2E', // Primary brand color, backgrounds
  cream: '#FAF7F0',  // Main app background
  amber: '#E8A33D',  // Highlights, accents
  rose: '#C4543A',   // Payable, losses, destructive actions
  mint: '#2F8F6E',   // Receivable, profit, success
  ink: '#0E1A14',    // Primary text
  inkMuted: '#7A8A82', // Secondary text, captions
  paper: '#F4EFE3',  // Surface colors, secondary backgrounds
};

export const Typography = {
  hero: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.7,
    color: Colors.ink,
  },
  sectionHeader: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: Colors.ink,
  },
  statValue: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.3,
    color: Colors.ink,
  },
  body: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: Colors.ink,
  },
  profitLoss: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    color: Colors.mint,
  },
  labelMini: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.3,
    color: Colors.inkMuted,
  },
  overline: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
    color: Colors.inkMuted,
  },
};

export const GlobalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  card: {
    backgroundColor: Colors.cream,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.paper,
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  paperCard: {
    backgroundColor: Colors.paper,
    borderRadius: 12,
    padding: 12,
  },
});
