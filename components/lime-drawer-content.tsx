import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView, type DrawerContentComponentProps } from '@react-navigation/drawer';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COMPANY, IMAGES } from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

type Item = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  href: Href;
};

const ITEMS: Item[] = [
  { label: 'Home', icon: 'radio-outline', href: '/(main)/(tabs)' },
  { label: 'Order services', icon: 'briefcase-outline', href: '/(main)/(tabs)/order' },
  { label: 'Shows', icon: 'calendar-outline', href: '/(main)/(tabs)/shows' },
  { label: 'Blog', icon: 'library-outline', href: '/(main)/(tabs)/blog' },
  { label: 'Contact', icon: 'mail-outline', href: '/(main)/(tabs)/contact' },
  { label: 'Profile', icon: 'person-outline', href: '/(main)/profile' },
  { label: 'Settings', icon: 'settings-outline', href: '/(main)/settings' },
  { label: 'Privacy', icon: 'shield-checkmark-outline', href: '/(main)/privacy' },
  { label: 'App info', icon: 'information-circle-outline', href: '/(main)/app-info' },
];

export function LimeDrawerContent(props: DrawerContentComponentProps) {
  const { colors, colorScheme } = useLimeTheme();
  const insets = useSafeAreaInsets();

  const go = (href: Href) => {
    props.navigation.closeDrawer();
    router.push(href);
  };

  const grad = colorScheme === 'dark' ? (['#14532D', '#0C0F0E'] as const) : (['#E8F5E9', '#F7FAF4'] as const);

  return (
    <View style={[styles.shell, { backgroundColor: colors.background }]}>
      <LinearGradient colors={grad} style={[styles.hero, { paddingTop: Math.max(48, insets.top + 12) }]}>
        <Image source={IMAGES.heroDrawer} style={styles.heroImg} contentFit="cover" />
        <LinearGradient
          colors={['transparent', 'rgba(12,15,14,0.92)']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.logoMark}>
          <Image
            source={IMAGES.logo}
            style={styles.logoImg}
            contentFit="cover"
            transition={200}
            accessibilityLabel={`${COMPANY.appName} logo`}
          />
        </View>
        <Text style={[styles.heroTitle, { fontFamily: Fonts.displayBold }]}>{COMPANY.appName}</Text>
        <Text style={styles.heroCo}>{COMPANY.name}</Text>
      </LinearGradient>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scroll}
        style={{ backgroundColor: colors.background }}>
        {ITEMS.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => go(item.href)}
            style={({ pressed }) => [
              styles.item,
              { backgroundColor: pressed ? colors.surfaceElevated : 'transparent' },
            ]}>
            <View style={[styles.iconWrap, { backgroundColor: colors.surfaceElevated }]}>
              <Ionicons name={item.icon} size={20} color={LimePalette.limeDeep} />
            </View>
            <Text style={[styles.itemLabel, { color: colors.text, fontFamily: Fonts.sansMedium }]}>
              {item.label}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={colors.icon} />
          </Pressable>
        ))}
      </DrawerContentScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border, paddingBottom: Math.max(16, insets.bottom + 8) }]}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>{COMPANY.tagline}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1 },
  hero: {
    paddingBottom: 20,
    paddingHorizontal: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  heroImg: { ...StyleSheet.absoluteFillObject, opacity: 0.35 },
  /** Matches logo.png’s black matte so the asset fills the squircle with no “white mat”. */
  logoMark: {
    width: 76,
    height: 76,
    marginBottom: 14,
    alignSelf: 'flex-start',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#000000',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.22)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },
  logoImg: { ...StyleSheet.absoluteFillObject },
  heroTitle: { color: '#fff', fontSize: 26, letterSpacing: -0.5 },
  heroCo: {
    color: LimePalette.limeMuted,
    fontSize: 12,
    marginTop: 4,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  scroll: { paddingTop: 8, paddingBottom: 24 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginHorizontal: 10,
    marginVertical: 2,
    gap: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemLabel: { flex: 1, fontSize: 16 },
  footer: { padding: 16, borderTopWidth: StyleSheet.hairlineWidth },
  footerText: { fontSize: 11, lineHeight: 16, textAlign: 'center' },
});
