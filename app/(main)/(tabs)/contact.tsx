import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useState } from 'react';
import { LayoutAnimation, Platform, Pressable, ScrollView, StyleSheet, Text, UIManager, View } from 'react-native';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY, CONTACT_FAQ, SERVICE_HOURS } from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ContactScreen() {
  const { colors } = useLimeTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (i: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenFaq((prev) => (prev === i ? null : i));
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Contact" subtitle="RADIOLIME LTD" showReturn />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.intro, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
          Reach the LimeCast team by email. No tracking — just a direct line to the studio.
        </Text>

        <Pressable
          onPress={() => void Linking.openURL(`mailto:${COMPANY.email}`)}
          style={({ pressed }) => [
            styles.emailCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.94 : 1,
            },
          ]}>
          <LinearGradientBand />
          <View style={[styles.emailIcon, { backgroundColor: LimePalette.mist }]}>
            <Ionicons name="mail-outline" size={28} color={LimePalette.forest} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.emailLabel, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>
              Email us
            </Text>
            <Text style={[styles.emailValue, { color: colors.text, fontFamily: Fonts.sansBold }]}>{COMPANY.email}</Text>
            <Text style={[styles.emailHint, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
              Tap to open your mail app
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={colors.icon} />
        </Pressable>

        <View style={[styles.hoursCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="time-outline" size={22} color={LimePalette.limeDeep} />
            <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: Fonts.display }]}>Service hours</Text>
          </View>
          {SERVICE_HOURS.lines.map((row, idx) => (
            <View
              key={row.day}
              style={[
                styles.hourRow,
                {
                  borderBottomColor: colors.border,
                  borderBottomWidth: idx === SERVICE_HOURS.lines.length - 1 ? 0 : StyleSheet.hairlineWidth,
                },
              ]}>
              <Text style={[styles.dayCol, { color: colors.text, fontFamily: Fonts.sansMedium }]}>{row.day}</Text>
              <Text style={[styles.hoursCol, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>{row.hours}</Text>
            </View>
          ))}
          <Text style={[styles.hoursNote, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>{SERVICE_HOURS.note}</Text>
        </View>

        <View style={styles.faqHeader}>
          <Ionicons name="help-circle-outline" size={22} color={LimePalette.limeDeep} />
          <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: Fonts.display }]}>FAQ</Text>
        </View>
        {CONTACT_FAQ.map((item, i) => {
          const open = openFaq === i;
          return (
            <Pressable
              key={item.q}
              onPress={() => toggleFaq(i)}
              style={[
                styles.faqItem,
                {
                  backgroundColor: colors.surface,
                  borderColor: open ? LimePalette.limeDeep : colors.border,
                },
              ]}>
              <View style={styles.faqTop}>
                <Text style={[styles.faqQ, { color: colors.text, fontFamily: Fonts.sansBold }]}>{item.q}</Text>
                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={22} color={colors.icon} />
              </View>
              {open ? (
                <Text style={[styles.faqA, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>{item.a}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

function LinearGradientBand() {
  return (
    <View style={styles.gradBand}>
      <View style={[styles.gradStripe, { backgroundColor: LimePalette.lime }]} />
      <View style={[styles.gradStripe, { backgroundColor: LimePalette.forest, opacity: 0.85 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 48, gap: 16 },
  intro: { fontSize: 15, lineHeight: 22, marginBottom: 4 },
  emailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 22,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    elevation: 3,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  gradBand: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    flexDirection: 'column',
  },
  gradStripe: { flex: 1 },
  emailIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  emailLabel: { fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  emailValue: { fontSize: 17, marginBottom: 4 },
  emailHint: { fontSize: 13 },
  hoursCard: {
    borderRadius: 22,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 4,
  },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  sectionTitle: { fontSize: 22, letterSpacing: -0.3 },
  hourRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
  },
  dayCol: { flex: 1, fontSize: 15 },
  hoursCol: { flex: 1, fontSize: 15, textAlign: 'right' },
  hoursNote: { fontSize: 13, lineHeight: 20, marginTop: 12, fontStyle: 'italic' },
  faqHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8, marginBottom: 4 },
  faqItem: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    marginBottom: 10,
  },
  faqTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  faqQ: { flex: 1, fontSize: 16, lineHeight: 22 },
  faqA: { marginTop: 12, fontSize: 15, lineHeight: 23, paddingRight: 8 },
});
