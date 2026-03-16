
import { DefaultTheme } from '@react-navigation/native'; // Örn: React Navigation için
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const colors = {
  primary: '#F87171', // Pastel Gül Kurusu
  secondary: '#FCB7D8', // Toz Pembe
  accent: '#818CF8', // Lavanta Moru
  background: '#FFF7ED', // Krem Beyazı
  surface: '#FFFFFF', // Saf Beyaz
  textPrimary: '#374151', // Koyu Gri
  textSecondary: '#6B7280', // Orta Gri
  success: '#34D399', // Pastel Yeşil
  warning: '#FBBF24', // Pastel Turuncu
  error: '#EF4444', // Pastel Kırmızı
  black: '#000000',
  white: '#FFFFFF',
};

export const typography = {
  fontFamily: {
    // İhtiyaç olursa burada fontları yükleyip tanımlayabiliriz
    // Örneğin: Poppins_400Regular, Poppins_600SemiBold
    regular: 'Poppins-Regular',
    semibold: 'Poppins-SemiBold',
    bold: 'Poppins-Bold',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
};

export const borderRadius = {
  sm: 2,
  md: 6,
  lg: 8,
  xl: 12,
  full: 9999,
};

export const shadows = {
  // React Native için StyleSheet.create ile gölgeler tanımlanır
  // Örn: elevation, shadowColor, shadowOffset, shadowOpacity, shadowRadius
  md: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Android için
  },
  pink: {
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
};

export const device = {
  width,
  height,
};

// React Navigation teması entegrasyonu
export const RNTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.textSecondary + '30', // Hafif border
    notification: colors.accent,
  },
};

export type Theme = typeof theme;

const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  device,
  RNTheme,
};

export default theme;
