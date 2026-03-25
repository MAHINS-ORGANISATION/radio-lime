import type { ReactNode } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

type Props = {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  /**
   * When true: left shows a styled return control; menu opens from the right.
   * Use on drawer destinations (Contact, Profile, Settings, Privacy, App info).
   */
  showReturn?: boolean;
};

export function ScreenHeader({ title, subtitle, right, showReturn }: Props) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { colors } = useLimeTheme();

  const openMenu = () => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const goBack = () => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(main)/(tabs)');
    }
  };

  return (
    <View style={[styles.row, { paddingTop: insets.top + 10, borderBottomColor: colors.border }]}>
      {showReturn ? (
        <>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={goBack}
            style={({ pressed }) => [
              styles.returnPill,
              {
                borderColor: colors.border,
                backgroundColor: pressed ? colors.surfaceElevated : `${LimePalette.lime}18`,
              },
            ]}
            hitSlop={8}>
            <Ionicons name="chevron-back" size={22} color={colors.text} />
          </Pressable>
          <View style={styles.center}>
            <Text style={[styles.title, { color: colors.text, fontFamily: Fonts.display }]}>{title}</Text>
            {subtitle ? (
              <Text
                style={[styles.sub, { color: colors.textSecondary, fontFamily: Fonts.sans }]}
                numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>
          <View style={styles.iconBtn}>
            {right ?? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Open menu"
                onPress={openMenu}
                style={({ pressed }) => [
                  styles.menuPill,
                  {
                    borderColor: colors.border,
                    backgroundColor: pressed ? colors.surfaceElevated : colors.surface,
                  },
                ]}
                hitSlop={8}>
                <Ionicons name="menu-outline" size={22} color={colors.text} />
              </Pressable>
            )}
          </View>
        </>
      ) : (
        <>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open menu"
            onPress={openMenu}
            style={styles.iconBtn}
            hitSlop={12}>
            <Ionicons name="menu-outline" size={26} color={colors.text} />
          </Pressable>
          <View style={styles.center}>
            <Text style={[styles.title, { color: colors.text, fontFamily: Fonts.display }]}>{title}</Text>
            {subtitle ? (
              <Text
                style={[styles.sub, { color: colors.textSecondary, fontFamily: Fonts.sans }]}
                numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>
          <View style={styles.iconBtn}>{right ?? null}</View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconBtn: { width: 44, alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  center: { flex: 1, alignItems: 'center' },
  title: { fontSize: 20, letterSpacing: -0.3 },
  sub: { fontSize: 12, marginTop: 2, fontFamily: Fonts.sans },
  returnPill: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  menuPill: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
