import { StyleSheet, Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { Fonts, TextStyles } from '@/constants/theme';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'heroHeading' | 'sectionHeader' | 'statValue' | 'defaultSemiBold' | 'subtitle' | 'profitLoss' | 'labelsMini' | 'overlineLabel' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  const getTypeStyle = () => {
    switch (type) {
      case 'heroHeading':
        return TextStyles.heroHeading;
      case 'sectionHeader':
        return TextStyles.sectionHeader;
      case 'statValue':
        return TextStyles.statValue;
      case 'defaultSemiBold':
        return { ...TextStyles.bodyText, fontWeight: '600', fontFamily: Fonts.semiBold };
      case 'subtitle':
        return TextStyles.sectionHeader;
      case 'profitLoss':
        return TextStyles.profitLoss;
      case 'labelsMini':
        return TextStyles.labelsMini;
      case 'overlineLabel':
        return TextStyles.overlineLabel;
      case 'link':
        return { ...TextStyles.bodyText, color: '#0a7ea4' };
      default:
        return TextStyles.bodyText;
    }
  };

  return (
    <Text
      style={[
        { color },
        getTypeStyle(),
        style,
      ]}
      {...rest}
    />
  );
}
