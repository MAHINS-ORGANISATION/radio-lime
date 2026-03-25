import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';
import type { ThemePreference } from '@/lib/storage';

const OPTIONS: { key: ThemePreference; label: string; hint: string }[] = [
  { key: 'system', label: 'System', hint: 'Match your device' },
  { key: 'light', label: 'Day studio', hint: 'Bright paper tones' },
  { key: 'dark', label: 'Night booth', hint: 'Low-light friendly' },
];

export default function SettingsScreen() {
  const { colors, preference, setPreference } = useLimeTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Settings" subtitle="Appearance" showReturn />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.section, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>Theme</Text>
        {OPTIONS.map((o) => {
          const active = preference === o.key;
          return (
            <Pressable
              key={o.key}
              onPress={() => void setPreference(o.key)}
              style={[
                styles.row,
                {
                  backgroundColor: colors.surface,
                  borderColor: active ? LimePalette.limeDeep : colors.border,
                },
              ]}>
              <View style={[styles.iconWrap, { backgroundColor: colors.surfaceElevated }]}>
                <Ionicons
                  name={o.key === 'dark' ? 'moon-outline' : o.key === 'light' ? 'sunny-outline' : 'phone-portrait-outline'}
                  size={22}
                  color={LimePalette.limeDeep}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.rowTitle, { color: colors.text, fontFamily: Fonts.sansBold }]}>{o.label}</Text>
                <Text style={[styles.rowHint, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>{o.hint}</Text>
              </View>
              {active ? <Ionicons name="checkmark-circle" size={24} color={LimePalette.forest} /> : null}
            </Pressable>
          );
        })}

        <View style={[styles.note, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="information-circle-outline" size={22} color={colors.icon} />
          <Text style={[styles.noteText, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
            LimeCast does not request permissions for analytics or storage of personal data. Your theme choice is saved
            locally on this device only.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40, gap: 12 },
  section: { fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 18,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: { fontSize: 17 },
  rowHint: { fontSize: 14, marginTop: 2 },
  note: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    marginTop: 12,
  },
  noteText: { flex: 1, fontSize: 14, lineHeight: 20 },
});
