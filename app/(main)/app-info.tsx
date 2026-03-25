import Constants from 'expo-constants';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY } from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

export default function AppInfoScreen() {
  const { colors } = useLimeTheme();
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="App info" subtitle={COMPANY.appName} showReturn />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.co, { color: LimePalette.limeDeep, fontFamily: Fonts.sansBold }]}>{COMPANY.name}</Text>
          <Text style={[styles.tag, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>{COMPANY.tagline}</Text>
          <View style={styles.divider} />
          <Row label="Version" value={version} colors={colors} />
          <Row label="Release" value="LimeCast · Expo SDK 54" colors={colors} />
          <Row label="Support" value={COMPANY.email} colors={colors} />
        </View>
        <Text style={[styles.foot, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
          Crafted with Fraunces & DM Sans. Animations powered by Reanimated. PDF export via Expo Print.
        </Text>
      </ScrollView>
    </View>
  );
}

function Row({ label, value, colors }: { label: string; value: string; colors: { text: string; textSecondary: string } }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: colors.text, fontFamily: Fonts.sans }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40, gap: 16 },
  card: { borderRadius: 22, padding: 20, borderWidth: StyleSheet.hairlineWidth, gap: 10 },
  co: { fontSize: 20, letterSpacing: -0.3 },
  tag: { fontSize: 15, lineHeight: 22 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(128,128,128,0.25)', marginVertical: 8 },
  row: { gap: 4 },
  rowLabel: { fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase' },
  rowValue: { fontSize: 16, lineHeight: 22 },
  foot: { fontSize: 13, lineHeight: 20, textAlign: 'center' },
});
