import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY } from '@/constants/limecast';
import { Fonts } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

const SECTIONS = [
  {
    title: 'Our commitment',
    body:
      `${COMPANY.appName} does not collect personal data for analytics or advertising. There are no third-party trackers, ad SDKs, or background data harvesters in this application.`,
  },
  {
    title: 'On-device only',
    body:
      'Theme preference, onboarding completion, and any profile details you choose to enter are stored only on this device so the app can work offline. Nothing you type here is sent to RADIOLIME LTD or any other server by this app.',
  },
  {
    title: 'No permission prompts',
    body:
      'This build is configured to avoid unnecessary runtime permissions. PDF export uses the system print/share flow without asking for photo or storage access for normal use.',
  },
  {
    title: 'Communications',
    body:
      'If you email or call us through links in the Contact screen, standard carrier or provider policies apply — that is outside the LimeCast app sandbox.',
  },
  {
    title: 'Updates',
    body:
      'We may update this statement as the product evolves. The in-app copy always reflects the privacy posture of the build you have installed.',
  },
];

export default function PrivacyScreen() {
  const { colors } = useLimeTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Privacy" subtitle="In-app policy" showReturn />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.lead, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
          Last updated: March 2025 · {COMPANY.name}
        </Text>
        {SECTIONS.map((s) => (
          <View key={s.title} style={[styles.block, { borderColor: colors.border }]}>
            <Text style={[styles.blockTitle, { color: colors.text, fontFamily: Fonts.display }]}>{s.title}</Text>
            <Text style={[styles.blockBody, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>{s.body}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40, gap: 14 },
  lead: { fontSize: 14, marginBottom: 8 },
  block: {
    borderLeftWidth: 3,
    paddingLeft: 14,
    gap: 8,
  },
  blockTitle: { fontSize: 18 },
  blockBody: { fontSize: 15, lineHeight: 22 },
});
