import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInRight, FadeOut } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import {
  ORDER_DETAILS_HERO,
  ORDER_PAGE_HERO,
  SERVICE_CATEGORIES,
  SERVICE_ITEMS,
  type ServiceItem,
} from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useProfile } from '@/contexts/profile-context';
import { useLimeTheme } from '@/contexts/theme-preference';
import { escapeHtml, generateAndShareOrderPdf, generateReference } from '@/lib/order-pdf';

const STEPS = ['Focus', 'Services', 'Details', 'Review'] as const;

export default function OrderScreen() {
  const { width } = useWindowDimensions();
  const { colors } = useLimeTheme();
  const { hasProfile, profile } = useProfile();
  const [step, setStep] = useState(0);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [preferredSlot, setPreferredSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [profileModal, setProfileModal] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  const itemsInCategory = useMemo(
    () => (categoryId ? SERVICE_ITEMS.filter((s) => s.categoryId === categoryId) : []),
    [categoryId]
  );

  const selectedItems: ServiceItem[] = useMemo(
    () => SERVICE_ITEMS.filter((s) => selectedIds.has(s.id)),
    [selectedIds]
  );

  const activeCategory = useMemo(
    () => SERVICE_CATEGORIES.find((c) => c.id === categoryId),
    [categoryId]
  );

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  const resetFlow = () => {
    setStep(0);
    setCategoryId(null);
    setSelectedIds(new Set());
    setPreferredSlot('');
    setNotes('');
  };

  const confirmOrder = async () => {
    if (!hasProfile || !profile) {
      setProfileModal(true);
      return;
    }
    if (selectedItems.length === 0) {
      Alert.alert('Select services', 'Choose at least one service to continue.');
      return;
    }

    setPdfLoading(true);
    const reference = generateReference('LC');
    const generatedAt = new Date();
    const formattedDate = escapeHtml(
      generatedAt.toLocaleString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    );

    const ok = await generateAndShareOrderPdf(
      {
        reference,
        formattedDate,
        lines: selectedItems.map((s) => ({ title: s.title, description: s.description })),
        preferredSlot,
        notes,
        profile,
      },
      () => setPdfLoading(false)
    );

    if (ok) {
      resetFlow();
      router.push('/(main)/(tabs)/contact');
    }
  };

  const stepChips = (
    <View style={styles.stepsWrap}>
      <View style={[styles.stepTrack, { backgroundColor: colors.border }]} />
      <View style={styles.steps}>
        {STEPS.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <View
              key={label}
              style={[styles.stepChipWrap, { width: Math.min((width - 64) / 4, 88) }]}
            >
              <View
                style={[
                  styles.stepCircle,
                  {
                    backgroundColor: done || active ? LimePalette.lime : colors.surfaceElevated,
                    borderColor: active ? LimePalette.forest : colors.border,
                    borderWidth: active ? 3 : 1,
                  },
                ]}>
                {done ? (
                  <Ionicons name="checkmark" size={14} color={LimePalette.forest} />
                ) : (
                  <Text style={[styles.stepNum, { color: active ? LimePalette.forest : colors.icon }]}>{i + 1}</Text>
                )}
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  { color: active ? colors.text : colors.textSecondary, fontFamily: Fonts.sansMedium },
                ]}
                numberOfLines={1}>
                {label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Request Service" subtitle="Professional intake" />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(500)} style={styles.heroBanner}>
          <Image source={ORDER_PAGE_HERO} style={StyleSheet.absoluteFillObject} contentFit="cover" />
          <LinearGradient
            colors={['rgba(12,15,14,0.15)', 'rgba(12,15,14,0.75)', '#0C0F0E']}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroTextBlock}>
            <Text style={[styles.heroKicker, { fontFamily: Fonts.sansMedium }]}>RADIOLIME LTD</Text>
            <Text style={[styles.heroTitle, { fontFamily: Fonts.displayBold }]}>Studio-grade requests</Text>
            <Text style={[styles.heroSub, { fontFamily: Fonts.sans }]}>
              Curated categories, unique visuals per service, and a calm path from idea to PDF — without pricing noise.
            </Text>
          </View>
        </Animated.View>

        {stepChips}

        {step === 0 && (
          <Animated.View entering={FadeInDown.duration(400)} exiting={FadeOut.duration(200)} style={styles.panel}>
            <Text style={[styles.lead, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
              Choose a focus. Each lane has its own look — pick the world that matches your build.
            </Text>
            <View style={styles.catGrid}>
              {SERVICE_CATEGORIES.map((c, idx) => (
                <Pressable
                  key={c.id}
                  onPress={() => {
                    setCategoryId(c.id);
                    setSelectedIds(new Set());
                    setStep(1);
                  }}
                  style={({ pressed }) => [{ opacity: pressed ? 0.95 : 1 }]}>
                  <Animated.View entering={FadeInRight.delay(idx * 70).springify()} style={styles.catCardOuter}>
                    <View style={[styles.catCard, { shadowColor: colors.cardShadow }]}>
                      <Image source={c.image} style={styles.catImg} contentFit="cover" transition={300} />
                      <LinearGradient
                        colors={['transparent', 'rgba(12,15,14,0.5)', 'rgba(12,15,14,0.96)']}
                        locations={[0.2, 0.55, 1]}
                        style={StyleSheet.absoluteFill}
                      />
                      <View style={styles.catBadge}>
                        <Ionicons name="layers-outline" size={14} color={LimePalette.lime} />
                        <Text style={[styles.catBadgeText, { fontFamily: Fonts.sansBold }]}>Lane</Text>
                      </View>
                      <View style={styles.catTextBlock}>
                        <Text style={[styles.catTitle, { fontFamily: Fonts.display }]}>{c.title}</Text>
                        <Text style={[styles.catSub, { fontFamily: Fonts.sans }]}>{c.subtitle}</Text>
                        <Text style={[styles.catDetail, { fontFamily: Fonts.sans }]} numberOfLines={2}>
                          {c.detail}
                        </Text>
                      </View>
                      <View style={styles.catFooter}>
                        <Text style={[styles.catCta, { fontFamily: Fonts.sansBold }]}>Explore</Text>
                        <Ionicons name="arrow-forward-circle" size={26} color={LimePalette.lime} />
                      </View>
                    </View>
                  </Animated.View>
                </Pressable>
              ))}
            </View>
          </Animated.View>
        )}

        {step === 1 && (
          <Animated.View entering={FadeInDown.duration(400)} exiting={FadeOut.duration(200)} style={styles.panel}>
            <Pressable onPress={() => setStep(0)} style={styles.backRow}>
              <Ionicons name="arrow-back" size={20} color={colors.tint} />
              <Text style={{ color: colors.tint, fontFamily: Fonts.sansMedium }}>Change focus</Text>
            </Pressable>
            {activeCategory ? (
              <View style={[styles.contextBanner, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Image source={activeCategory.image} style={styles.contextThumb} contentFit="cover" />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.contextLabel, { color: colors.tint, fontFamily: Fonts.sansMedium }]}>
                    {activeCategory.title}
                  </Text>
                  <Text style={[styles.contextDetail, { color: colors.textSecondary, fontFamily: Fonts.sans }]} numberOfLines={2}>
                    {activeCategory.detail}
                  </Text>
                </View>
              </View>
            ) : null}
            <Text style={[styles.lead, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
              Tap cards to add services. Every thumbnail is a unique reference image for that deliverable.
            </Text>
            {itemsInCategory.map((item, idx) => {
              const on = selectedIds.has(item.id);
              return (
                <Pressable key={item.id} onPress={() => toggle(item.id)}>
                  <Animated.View entering={FadeInRight.delay(idx * 55).springify()} style={styles.svcWrap}>
                    <View
                      style={[
                        styles.svcCard,
                        {
                          backgroundColor: colors.surface,
                          borderColor: on ? LimePalette.limeDeep : colors.border,
                          borderWidth: on ? 2 : StyleSheet.hairlineWidth,
                        },
                      ]}>
                      <View style={styles.svcImgWrap}>
                        <Image source={item.image} style={styles.svcImg} contentFit="cover" />
                        <LinearGradient
                          colors={['transparent', 'rgba(0,0,0,0.35)']}
                          style={StyleSheet.absoluteFill}
                        />
                        {on ? (
                          <View style={styles.svcSelectedMark}>
                            <Ionicons name="checkmark-circle" size={28} color={LimePalette.lime} />
                          </View>
                        ) : null}
                      </View>
                      <View style={styles.svcBody}>
                        <View style={styles.svcTagRow}>
                          <View style={[styles.tagPill, { backgroundColor: `${LimePalette.lime}22` }]}>
                            <Text style={[styles.tagText, { color: LimePalette.forest, fontFamily: Fonts.sansMedium }]}>
                              {item.detail}
                            </Text>
                          </View>
                        </View>
                        <Text style={[styles.svcTitle, { color: colors.text, fontFamily: Fonts.sansBold }]}>{item.title}</Text>
                        <Text style={[styles.svcDesc, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
                          {item.description}
                        </Text>
                      </View>
                    </View>
                  </Animated.View>
                </Pressable>
              );
            })}
            <Pressable
              onPress={() => setStep(2)}
              disabled={selectedItems.length === 0}
              style={[
                styles.primaryBtn,
                { backgroundColor: selectedItems.length === 0 ? colors.border : LimePalette.lime },
              ]}>
              <Text
                style={[
                  styles.primaryBtnText,
                  { color: selectedItems.length === 0 ? colors.icon : '#0C0F0E', fontFamily: Fonts.sansBold },
                ]}>
                Continue
              </Text>
              <Ionicons name="arrow-forward" size={18} color={selectedItems.length === 0 ? colors.icon : '#0C0F0E'} />
            </Pressable>
          </Animated.View>
        )}

        {step === 2 && (
          <Animated.View entering={FadeInDown.duration(400)} exiting={FadeOut.duration(200)} style={styles.panel}>
            <Pressable onPress={() => setStep(1)} style={styles.backRow}>
              <Ionicons name="arrow-back" size={20} color={colors.tint} />
              <Text style={{ color: colors.tint, fontFamily: Fonts.sansMedium }}>Back</Text>
            </Pressable>

            <View style={styles.detailsHero}>
              <Image source={ORDER_DETAILS_HERO} style={styles.detailsHeroImg} contentFit="cover" />
              <LinearGradient
                colors={['transparent', 'rgba(12,15,14,0.85)']}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.detailsHeroText}>
                <Ionicons name="calendar-number-outline" size={22} color={LimePalette.lime} />
                <Text style={[styles.detailsHeroTitle, { fontFamily: Fonts.display }]}>Schedule & notes</Text>
                <Text style={[styles.detailsHeroSub, { fontFamily: Fonts.sans }]}>
                  Tell us when you’d like to move — we’ll align in the PDF.
                </Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>
                Preferred schedule
              </Text>
              <TextInput
                value={preferredSlot}
                onChangeText={setPreferredSlot}
                placeholder="e.g. Next month, Tuesday mornings GMT"
                placeholderTextColor={colors.icon}
                style={[
                  styles.input,
                  { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface },
                ]}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>
                Notes for our team
              </Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Goals, deliverables, references, tech stack…"
                placeholderTextColor={colors.icon}
                multiline
                style={[
                  styles.inputArea,
                  { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface },
                ]}
              />
            </View>

            <Pressable onPress={() => setStep(3)} style={[styles.primaryBtn, { backgroundColor: LimePalette.lime }]}>
              <Text style={[styles.primaryBtnText, { color: '#0C0F0E', fontFamily: Fonts.sansBold }]}>Review order</Text>
              <Ionicons name="document-text-outline" size={18} color="#0C0F0E" />
            </Pressable>
          </Animated.View>
        )}

        {step === 3 && (
          <Animated.View entering={FadeInDown.duration(400)} exiting={FadeOut.duration(200)} style={styles.panel}>
            <Pressable onPress={() => setStep(2)} style={styles.backRow}>
              <Ionicons name="arrow-back" size={20} color={colors.tint} />
              <Text style={{ color: colors.tint, fontFamily: Fonts.sansMedium }}>Back</Text>
            </Pressable>

            <View style={[styles.receiptCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <LinearGradient
                colors={[`${LimePalette.lime}18`, 'transparent']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
              <Text style={[styles.reviewTitle, { color: colors.text, fontFamily: Fonts.display }]}>Order summary</Text>
              <Text style={[styles.receiptHint, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
                Each line keeps the same artwork as in your selection — unique per service.
              </Text>
              <View style={styles.receiptDivider} />

              {selectedItems.map((s) => (
                <View key={s.id} style={styles.reviewRow}>
                  <Image source={s.image} style={styles.reviewThumb} contentFit="cover" />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.svcTitle, { color: colors.text, fontFamily: Fonts.sansBold }]}>{s.title}</Text>
                    <Text style={[styles.tagText, { color: colors.tint, fontFamily: Fonts.sansMedium, marginTop: 4 }]}>
                      {s.detail}
                    </Text>
                    <Text style={[styles.svcDesc, { color: colors.textSecondary, fontFamily: Fonts.sans, marginTop: 6 }]}>
                      {s.description}
                    </Text>
                  </View>
                </View>
              ))}

              <View style={styles.receiptDivider} />

              <View style={styles.reviewMetaRow}>
                <Ionicons name="calendar-outline" size={18} color={colors.textSecondary} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.svcDesc, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>Schedule</Text>
                  <Text style={[styles.svcTitle, { color: colors.text, fontFamily: Fonts.sansMedium }]}>
                    {preferredSlot || 'To be agreed together'}
                  </Text>
                </View>
              </View>
            </View>

            <Pressable
              onPress={() => void confirmOrder()}
              disabled={pdfLoading}
              style={[styles.confirmBtn, { backgroundColor: LimePalette.forest }]}>
              {pdfLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Text style={[styles.confirmBtnText, { fontFamily: Fonts.sansBold }]}>Confirm & generate PDF</Text>
                  <Ionicons name="download-outline" size={20} color="#fff" />
                </>
              )}
            </Pressable>
          </Animated.View>
        )}
      </ScrollView>

      <Modal visible={profileModal} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setProfileModal(false)}>
          <Animated.View entering={FadeIn.duration(300)}>
            <Pressable
              style={[styles.modalCard, { backgroundColor: colors.surface, shadowColor: colors.cardShadow }]}
              onPress={(e) => e.stopPropagation()}>
              <View style={[styles.modalIconWrap, { backgroundColor: LimePalette.mist }]}>
                <Ionicons name="person-circle" size={32} color={LimePalette.forest} />
              </View>
              <Text style={[styles.modalTitle, { color: colors.text, fontFamily: Fonts.display }]}>Profile needed</Text>
              <Text style={[styles.modalBody, { color: colors.textSecondary, fontFamily: Fonts.sans }]}>
                Create a local profile so we can include your details in the PDF confirmation. LimeCast does not send your
                data anywhere — it stays safely on your device.
              </Text>
              <Pressable
                onPress={() => {
                  setProfileModal(false);
                  router.push('/(main)/profile');
                }}
                style={[styles.primaryBtn, { backgroundColor: LimePalette.lime }]}>
                <Text style={[styles.primaryBtnText, { color: '#0C0F0E', fontFamily: Fonts.sansBold }]}>Create profile</Text>
              </Pressable>
              <Pressable onPress={() => setProfileModal(false)} style={styles.textBtn}>
                <Text style={{ color: colors.tint, fontFamily: Fonts.sansMedium }}>Cancel</Text>
              </Pressable>
            </Pressable>
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingBottom: 120 },
  heroBanner: {
    marginHorizontal: 16,
    marginTop: 4,
    borderRadius: 26,
    height: 168,
    overflow: 'hidden',
    marginBottom: 8,
  },
  heroTextBlock: { position: 'absolute', left: 18, right: 18, bottom: 18, gap: 6 },
  heroKicker: { color: LimePalette.limeMuted, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' },
  heroTitle: { color: '#fff', fontSize: 24, letterSpacing: -0.5 },
  heroSub: { color: 'rgba(255,255,255,0.88)', fontSize: 14, lineHeight: 20 },

  stepsWrap: { marginBottom: 20, marginTop: 8, paddingHorizontal: 8 },
  stepTrack: {
    position: 'absolute',
    left: 36,
    right: 36,
    top: 16,
    height: 3,
    borderRadius: 2,
    opacity: 0.35,
  },
  steps: { flexDirection: 'row', justifyContent: 'space-between' },
  stepChipWrap: { alignItems: 'center' },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stepNum: { fontSize: 13, fontFamily: Fonts.sansBold },
  stepLabel: { fontSize: 10, textAlign: 'center', letterSpacing: 0.3 },

  panel: { gap: 16, paddingHorizontal: 16 },
  lead: { fontSize: 16, lineHeight: 24, marginBottom: 4 },

  catGrid: { gap: 16 },
  catCardOuter: { borderRadius: 24 },
  catCard: {
    borderRadius: 24,
    overflow: 'hidden',
    minHeight: 200,
    elevation: 6,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
  },
  catImg: { ...StyleSheet.absoluteFillObject },
  catBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  catBadgeText: { color: '#fff', fontSize: 11, letterSpacing: 0.8, textTransform: 'uppercase' },
  catTextBlock: { position: 'absolute', left: 16, right: 16, bottom: 52, gap: 6 },
  catTitle: { color: '#fff', fontSize: 22, letterSpacing: -0.3 },
  catSub: { color: 'rgba(255,255,255,0.9)', fontSize: 14 },
  catDetail: { color: 'rgba(255,255,255,0.78)', fontSize: 13, lineHeight: 18 },
  catFooter: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  catCta: { color: LimePalette.lime, fontSize: 15 },

  backRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  contextBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
  },
  contextThumb: { width: 64, height: 64, borderRadius: 16 },
  contextLabel: { fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  contextDetail: { fontSize: 13, lineHeight: 18 },

  svcWrap: { marginBottom: 14 },
  svcCard: {
    borderRadius: 22,
    overflow: 'hidden',
    flexDirection: 'row',
    elevation: 2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  svcImgWrap: { width: 112, minHeight: 132, position: 'relative' },
  svcImg: { ...StyleSheet.absoluteFillObject },
  svcSelectedMark: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.25)' },
  svcBody: { flex: 1, padding: 14, justifyContent: 'center', gap: 6 },
  svcTagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tagPill: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  tagText: { fontSize: 11, letterSpacing: 0.4 },
  svcTitle: { fontSize: 16, lineHeight: 22 },
  svcDesc: { fontSize: 14, lineHeight: 20 },

  detailsHero: {
    borderRadius: 22,
    overflow: 'hidden',
    height: 120,
    marginBottom: 4,
  },
  detailsHeroImg: { ...StyleSheet.absoluteFillObject },
  detailsHeroText: { position: 'absolute', left: 16, right: 16, bottom: 14, gap: 4 },
  detailsHeroTitle: { color: '#fff', fontSize: 20 },
  detailsHeroSub: { color: 'rgba(255,255,255,0.85)', fontSize: 13, lineHeight: 18 },

  inputGroup: { gap: 8, marginTop: 4 },
  fieldLabel: { fontSize: 13, letterSpacing: 0.8, textTransform: 'uppercase' },
  input: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    fontFamily: Fonts.sans,
  },
  inputArea: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 140,
    textAlignVertical: 'top',
    fontSize: 16,
    fontFamily: Fonts.sans,
  },

  primaryBtn: {
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  primaryBtnText: { fontSize: 16 },

  receiptCard: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 4,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  reviewTitle: { fontSize: 24, textAlign: 'center', marginBottom: 6 },
  receiptHint: { fontSize: 13, lineHeight: 19, textAlign: 'center', marginBottom: 8 },
  receiptDivider: { height: 1, backgroundColor: 'rgba(150,150,150,0.2)', marginVertical: 14 },
  reviewRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 10 },
  reviewThumb: { width: 56, height: 56, borderRadius: 14 },
  reviewMetaRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },

  confirmBtn: {
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 16,
    elevation: 4,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  confirmBtnText: { fontSize: 17, color: '#fff' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 28,
    padding: 24,
    gap: 16,
    alignItems: 'center',
    elevation: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
  },
  modalIconWrap: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  modalTitle: { fontSize: 26, textAlign: 'center' },
  modalBody: { fontSize: 16, lineHeight: 24, textAlign: 'center', marginBottom: 8 },
  textBtn: { alignItems: 'center', paddingVertical: 12, marginTop: 4 },
});
