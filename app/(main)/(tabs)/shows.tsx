import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInRight, FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { IMAGES, SHOW_SCHEDULE, type ShowSlot } from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

const WEEK_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

/** Per-slot accent: border + icon circle + icon color */
const SLOT_ACCENTS = [
  {
    border: LimePalette.lime,
    iconBg: 'rgba(190, 242, 100, 0.28)',
    iconColor: LimePalette.forest,
  },
  {
    border: '#38BDF8',
    iconBg: 'rgba(56, 189, 248, 0.22)',
    iconColor: '#0369A1',
  },
  {
    border: LimePalette.coral,
    iconBg: 'rgba(251, 113, 133, 0.22)',
    iconColor: '#BE123C',
  },
  {
    border: LimePalette.accent,
    iconBg: 'rgba(253, 230, 138, 0.35)',
    iconColor: '#A16207',
  },
] as const;

function hostInitials(host: string): string {
  const parts = host.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
  }
  return host.slice(0, 2).toUpperCase();
}

function ShowsStatChip({
  icon,
  label,
  value,
  colors,
  colorScheme,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  colors: { surface: string; border: string; text: string; textSecondary: string };
  colorScheme: 'light' | 'dark';
}) {
  const grad =
    colorScheme === 'dark'
      ? (['rgba(20,83,45,0.5)', 'rgba(26,31,28,0.95)'] as const)
      : (['rgba(190,242,100,0.2)', '#FFFFFF'] as const);
  return (
    <View style={[styles.statChip, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <LinearGradient colors={grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <View style={[styles.statIconWrap, { backgroundColor: `${LimePalette.lime}24` }]}>
        <Ionicons name={icon} size={18} color={LimePalette.limeDeep} />
      </View>
      <Text style={[styles.statValue, { color: colors.text, fontFamily: Fonts.displayBold }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>{label}</Text>
    </View>
  );
}

function WeekRhythmStrip({ colors, colorScheme }: { colors: { border: string; surfaceElevated: string }; colorScheme: 'light' | 'dark' }) {
  return (
    <View style={[styles.weekCard, { borderColor: colors.border, backgroundColor: colors.surfaceElevated }]}>
      <View style={styles.weekHeader}>
        <Ionicons name="calendar-number-outline" size={18} color={LimePalette.limeDeep} />
        <Text style={[styles.weekTitle, { color: colorScheme === 'dark' ? '#E8F5E9' : LimePalette.forest, fontFamily: Fonts.sansBold }]}>
          Week rhythm
        </Text>
        <View style={[styles.weekLiveDot, { backgroundColor: LimePalette.coral }]} />
        <Text style={[styles.weekSub, { color: colorScheme === 'dark' ? '#A3B5A8' : '#5C6B62', fontFamily: Fonts.sans }]}>
          GMT
        </Text>
      </View>
      <View style={styles.weekRow}>
        {WEEK_LETTERS.map((letter, i) => {
          const isWeekend = i >= 5;
          const fill = isWeekend
            ? colorScheme === 'dark'
              ? ['rgba(251,113,133,0.35)', 'rgba(190,242,100,0.12)']
              : ['rgba(251,113,133,0.25)', 'rgba(190,242,100,0.15)']
            : colorScheme === 'dark'
              ? ['rgba(34,42,38,0.9)', 'rgba(26,31,28,0.95)']
              : ['#F7FAF4', '#FFFFFF'];
          return (
            <LinearGradient
              key={`${letter}-${i}`}
              colors={fill as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.weekCell, { borderColor: isWeekend ? `${LimePalette.coral}55` : colors.border }]}>
              <Text
                style={[
                  styles.weekLetter,
                  {
                    color: isWeekend ? LimePalette.coral : LimePalette.limeDeep,
                    fontFamily: Fonts.sansBold,
                  },
                ]}>
                {letter}
              </Text>
            </LinearGradient>
          );
        })}
      </View>
    </View>
  );
}

function ScheduleShowCard({
  slot,
  index,
  colors,
  colorScheme,
}: {
  slot: ShowSlot;
  index: number;
  colors: {
    surface: string;
    border: string;
    text: string;
    textSecondary: string;
    surfaceElevated: string;
  };
  colorScheme: 'light' | 'dark';
}) {
  const accent = SLOT_ACCENTS[index % SLOT_ACCENTS.length]!;
  const initials = hostInitials(slot.host);

  const onPress = () => {
    if (Platform.OS !== 'web') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return (
    <Pressable onPress={onPress}>
      <View
        style={[
          styles.showCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            shadowColor: colorScheme === 'dark' ? '#000' : LimePalette.forest,
          },
        ]}>
        <LinearGradient
          colors={[`${accent.border}44`, 'transparent']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 0.12, y: 0.5 }}
          style={styles.showCardAccent}
        />
        <View style={[styles.showIconCircle, { backgroundColor: accent.iconBg }]}>
          <Ionicons name={slot.icon} size={22} color={accent.iconColor} />
        </View>
        <View style={styles.showCardMid}>
          <View style={styles.showTitleRow}>
            <Text style={[styles.showTitle, { color: colors.text, fontFamily: Fonts.display }]}>{slot.title}</Text>
            <View style={[styles.slotPill, { backgroundColor: `${LimePalette.lime}1F` }]}>
              <Text style={[styles.slotPillText, { color: LimePalette.limeDeep, fontFamily: Fonts.sansMedium }]}>
                Slot {index + 1}
              </Text>
            </View>
          </View>
          <Text style={[styles.tagline, { color: colors.textSecondary, fontFamily: Fonts.sans }]} numberOfLines={2}>
            {slot.tagline}
          </Text>
          <View style={styles.hostRow}>
            <View style={[styles.avatar, { borderColor: accent.border, backgroundColor: colors.surfaceElevated }]}>
              <Text style={[styles.avatarText, { color: accent.iconColor, fontFamily: Fonts.sansBold }]}>{initials}</Text>
            </View>
            <Text style={[styles.host, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>with {slot.host}</Text>
            <Ionicons name="mic-outline" size={14} color={LimePalette.limeDeep} style={{ marginLeft: 4 }} />
          </View>
        </View>
        <View style={[styles.timeStack, { backgroundColor: colors.surfaceElevated }]}>
          <Ionicons name="time-outline" size={16} color={LimePalette.limeDeep} />
          <Text style={[styles.timeText, { color: LimePalette.limeDeep, fontFamily: Fonts.sansBold }]}>{slot.time}</Text>
          <View style={[styles.dayBadge, { backgroundColor: `${LimePalette.coral}20` }]}>
            <Text style={[styles.dayText, { color: LimePalette.coral, fontFamily: Fonts.sansMedium }]}>{slot.day}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export default function ShowsScreen() {
  const { colors, colorScheme } = useLimeTheme();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Shows" subtitle="Weekly rhythm" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(520).springify()}>
          <View style={[styles.hero, { shadowColor: colors.cardShadow }]}>
            <Image source={IMAGES.heroShows} style={styles.heroImg} contentFit="cover" />
            <LinearGradient colors={['rgba(12,15,14,0.05)', 'rgba(12,15,14,0.45)', 'rgba(12,15,14,0.92)']} style={StyleSheet.absoluteFill} />
            <LinearGradient
              colors={['transparent', `${LimePalette.lime}18`]}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.heroKickerRow}>
              <LinearGradient
                colors={[`${LimePalette.lime}55`, `${LimePalette.forest}88`]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.heroKickerGrad}>
                <Ionicons name="radio" size={14} color="#fff" />
                <Text style={[styles.heroKicker, { fontFamily: Fonts.sansBold }]}>ON AIR GRID</Text>
              </LinearGradient>
            </View>
            <View style={styles.heroIconRow}>
              <View style={styles.heroMiniPill}>
                <Ionicons name="sunny-outline" size={16} color="#FDE68A" />
                <Text style={[styles.heroMiniText, { fontFamily: Fonts.sansMedium }]}>Dawn → night</Text>
              </View>
              <View style={styles.heroMiniPill}>
                <Ionicons name="musical-notes-outline" size={16} color={LimePalette.lime} />
                <Text style={[styles.heroMiniText, { fontFamily: Fonts.sansMedium }]}>Curated flow</Text>
              </View>
            </View>
            <Text style={[styles.heroTitle, { fontFamily: Fonts.displayBold }]}>The LimeCast grid</Text>
            <Text style={[styles.heroBody, { fontFamily: Fonts.sans }]}>
              Anchored shows, human hosts, and room for surprise takeovers — presented with colour, rhythm, and calm.
            </Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(80).duration(480).springify()} style={styles.statsRow}>
          <ShowsStatChip
            icon="albums-outline"
            value="4"
            label="Show slots"
            colors={colors}
            colorScheme={colorScheme}
          />
          <ShowsStatChip
            icon="infinite-outline"
            value="7"
            label="Days / week"
            colors={colors}
            colorScheme={colorScheme}
          />
          <ShowsStatChip
            icon="people-outline"
            value="4+"
            label="Voices"
            colors={colors}
            colorScheme={colorScheme}
          />
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(140).duration(480).springify()}>
          <WeekRhythmStrip colors={colors} colorScheme={colorScheme} />
        </Animated.View>

        <View style={styles.sectionHead}>
          <Ionicons name="list-outline" size={20} color={LimePalette.limeDeep} />
          <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: Fonts.display }]}>Line-up</Text>
          <View style={[styles.sectionRule, { backgroundColor: colors.border }]} />
        </View>

        <View style={styles.listGap}>
          {SHOW_SCHEDULE.map((s, idx) => (
            <Animated.View key={s.id} entering={FadeInRight.delay(120 + idx * 65).springify()}>
              <ScheduleShowCard slot={s} index={idx} colors={colors} colorScheme={colorScheme} />
            </Animated.View>
          ))}
        </View>

        <Animated.View entering={FadeInUp.delay(280).duration(520).springify()}>
          <LinearGradient
            colors={
              colorScheme === 'dark'
                ? ['rgba(20,83,45,0.55)', 'rgba(26,31,28,0.98)']
                : ['rgba(190,242,100,0.35)', '#FFFFFF']
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.callout, { borderColor: colors.border }]}>
            <View style={styles.calloutIconRow}>
              <Ionicons name="sparkles" size={22} color={LimePalette.limeDeep} />
              <Ionicons name="headset-outline" size={22} color="#0369A1" />
              <Ionicons name="heart-outline" size={20} color={LimePalette.coral} />
            </View>
            <Text style={[styles.calloutTitle, { color: colors.text, fontFamily: Fonts.displayBold }]}>
              Stay in the signal
            </Text>
            <Text style={[styles.calloutBody, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
              Times shown in GMT. Tap a card for a light haptic tick — your weekly grid, dressed for the booth.
            </Text>
            <View style={styles.calloutChips}>
              <View style={[styles.calloutChip, { backgroundColor: `${LimePalette.lime}2E` }]}>
                <Ionicons name="shield-checkmark-outline" size={14} color={LimePalette.forest} />
                <Text style={[styles.calloutChipText, { color: LimePalette.forest, fontFamily: Fonts.sansMedium }]}>
                  Local-first
                </Text>
              </View>
              <View style={[styles.calloutChip, { backgroundColor: 'rgba(56,189,248,0.2)' }]}>
                <Ionicons name="color-wand-outline" size={14} color="#0369A1" />
                <Text style={[styles.calloutChipText, { color: '#0369A1', fontFamily: Fonts.sansMedium }]}>Craft UI</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 44, gap: 14 },
  hero: {
    borderRadius: 28,
    overflow: 'hidden',
    minHeight: 228,
    padding: 20,
    justifyContent: 'flex-end',
    marginBottom: 2,
    elevation: 8,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
  },
  heroImg: { ...StyleSheet.absoluteFillObject },
  heroKickerRow: { marginBottom: 10 },
  heroKickerGrad: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  heroKicker: { color: '#fff', fontSize: 11, letterSpacing: 1.6 },
  heroIconRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  heroMiniPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  heroMiniText: { color: 'rgba(255,255,255,0.92)', fontSize: 12 },
  heroTitle: { color: '#fff', fontSize: 26, marginBottom: 8, letterSpacing: -0.5 },
  heroBody: { color: 'rgba(255,255,255,0.9)', fontSize: 15, lineHeight: 22 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statChip: {
    flex: 1,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
    gap: 6,
    overflow: 'hidden',
    minHeight: 96,
    justifyContent: 'center',
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: { fontSize: 20, letterSpacing: -0.4 },
  statLabel: { fontSize: 11, textAlign: 'center' },
  weekCard: {
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 14,
    gap: 12,
  },
  weekHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  weekTitle: { fontSize: 14, letterSpacing: 0.2, flex: 1 },
  weekLiveDot: { width: 8, height: 8, borderRadius: 4 },
  weekSub: { fontSize: 11 },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 4 },
  weekCell: {
    flex: 1,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  weekLetter: { fontSize: 13 },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    marginBottom: 2,
  },
  sectionTitle: { fontSize: 20, letterSpacing: -0.3 },
  sectionRule: { flex: 1, height: StyleSheet.hairlineWidth, marginLeft: 4 },
  listGap: { gap: 12 },
  showCard: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    elevation: 4,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
  },
  showCardAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
  },
  showIconCircle: {
    width: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
    marginLeft: 12,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  showCardMid: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, gap: 6 },
  showTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  showTitle: { fontSize: 18, letterSpacing: -0.35, flexShrink: 1 },
  slotPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  slotPillText: { fontSize: 10, letterSpacing: 0.4 },
  tagline: { fontSize: 13, lineHeight: 18 },
  hostRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 11 },
  host: { fontSize: 13, flex: 1 },
  timeStack: {
    width: 100,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 6,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderLeftColor: 'rgba(128,128,128,0.2)',
  },
  timeText: { fontSize: 11, textAlign: 'center' },
  dayBadge: { paddingHorizontal: 6, paddingVertical: 4, borderRadius: 8 },
  dayText: { fontSize: 10, textAlign: 'center' },
  callout: {
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
    gap: 10,
    marginTop: 4,
  },
  calloutIconRow: { flexDirection: 'row', gap: 12, marginBottom: 4 },
  calloutTitle: { fontSize: 20, letterSpacing: -0.3 },
  calloutBody: { fontSize: 14, lineHeight: 21 },
  calloutChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  calloutChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  calloutChipText: { fontSize: 12 },
});
