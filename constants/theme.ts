import { Platform } from 'react-native';

/** Lime & charcoal broadcast palette */
export const LimePalette = {
  lime: '#BEF264',
  limeMuted: '#86EFAC',
  limeDeep: '#4D7C0F',
  forest: '#14532D',
  charcoal: '#0C0F0E',
  slate: '#1A1F1C',
  mist: '#E8F5E9',
  paper: '#F7FAF4',
  accent: '#FDE68A',
  coral: '#FB7185',
} as const;

const tintLight = LimePalette.forest;
const tintDark = LimePalette.lime;

export const Colors = {
  light: {
    text: '#0C0F0E',
    textSecondary: '#3F4F44',
    background: LimePalette.paper,
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    tint: tintLight,
    icon: '#5C6B62',
    tabIconDefault: '#8A9A8E',
    tabIconSelected: tintLight,
    border: '#DDE8DF',
    overlay: 'rgba(12, 15, 14, 0.45)',
    cardShadow: 'rgba(20, 83, 45, 0.08)',
  },
  dark: {
    text: '#F1F5F0',
    textSecondary: '#A3B5A8',
    background: LimePalette.charcoal,
    surface: LimePalette.slate,
    surfaceElevated: '#222A26',
    tint: tintDark,
    icon: '#9CA89E',
    tabIconDefault: '#6B756E',
    tabIconSelected: tintDark,
    border: '#2D3832',
    overlay: 'rgba(0, 0, 0, 0.55)',
    cardShadow: 'rgba(0, 0, 0, 0.35)',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'DMSans_400Regular',
    sansMedium: 'DMSans_500Medium',
    sansBold: 'DMSans_700Bold',
    display: 'Fraunces_600SemiBold',
    displayBold: 'Fraunces_700Bold',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'DMSans_400Regular',
    sansMedium: 'DMSans_500Medium',
    sansBold: 'DMSans_700Bold',
    display: 'Fraunces_600SemiBold',
    displayBold: 'Fraunces_700Bold',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'DMSans_400Regular',
    sansMedium: 'DMSans_500Medium',
    sansBold: 'DMSans_700Bold',
    display: 'Fraunces_600SemiBold',
    displayBold: 'Fraunces_700Bold',
    serif: "Georgia, 'Times New Roman', serif",
    rounded: 'system-ui',
    mono: "ui-monospace, monospace",
  },
});
