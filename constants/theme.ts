import { Platform, StyleSheet } from 'react-native';

export const COLORS = {
  background: '#F6F1E8',
  backgroundAlt: '#EEF3F9',
  surface: '#FFFDF9',
  surfaceMuted: '#F6F7FB',
  ink: '#122033',
  text: '#1B2B3C',
  muted: '#66748A',
  border: '#D9E0EA',
  accent: '#2F6BFF',
  accentSoft: '#E7F0FF',
  accentInk: '#0F2B6B',
  secondary: '#D7A84A',
  secondarySoft: '#FFF4D8',
  success: '#157A57',
  successSoft: '#E9F8F1',
  warning: '#A56400',
  warningSoft: '#FFF1D9',
  danger: '#C63B3B',
  dangerSoft: '#FCE8E8',
};

export const RADII = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const SHADOW = Platform.select({
  ios: {
    shadowColor: '#102033',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  android: {
    elevation: 4,
  },
  default: {},
});

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  surfaceCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
});