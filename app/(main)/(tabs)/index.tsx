import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

import { AudioWaveBars } from '@/components/audio-wave-bars';
import { ScreenHeader } from '@/components/screen-header';
import {
  BLOG_POSTS,
  COMPANY,
  HOME_EXPERTISE_CATEGORY_IMAGES,
  HOME_QUOTE,
  IMAGES,
  SERVICE_CATEGORIES,
} from '@/constants/limecast';
import { Fonts, LimePalette } from '@/constants/theme';
import { useLimeTheme } from '@/contexts/theme-preference';

const QUICK_ACTIONS = [
  { id: 'order', title: 'Order', icon: 'briefcase-outline' as const, route: '/(main)/(tabs)/order' },
  { id: 'blog', title: 'Blog', icon: 'library-outline' as const, route: '/(main)/(tabs)/blog' },
  { id: 'shows', title: 'Shows', icon: 'calendar-outline' as const, route: '/(main)/(tabs)/shows' },
  { id: 'profile', title: 'Profile', icon: 'person-outline' as const, route: '/(main)/profile' },
];

export default function HomeScreen() {
  const { colors, colorScheme } = useLimeTheme();
  const { width, height } = useWindowDimensions();
  const serviceCardWidth = Math.min(width * 0.75, 420);
  const heroMinHeight = Math.min(Math.max(height * 0.42, 260), 420);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="LimeCast" subtitle={COMPANY.name} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <Animated.View entering={FadeInDown.duration(600).springify()}>
          <View
            style={[
              styles.heroWrap,
              { shadowColor: colors.cardShadow, minHeight: heroMinHeight, height: heroMinHeight },
            ]}>
            <Image source={IMAGES.heroHome} style={styles.heroImg} contentFit="cover" transition={500} />
            <LinearGradient
              colors={['transparent', 'rgba(12,15,14,0.95)']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.livePill}>
              <View style={styles.liveDot} />
              <Text style={[styles.liveText, { fontFamily: Fonts.sansBold }]}>Studio signal</Text>
            </View>
            <View style={styles.heroInner}>
              <AudioWaveBars />
              <Text style={[styles.heroTitle, { fontFamily: Fonts.displayBold }]}>Broadcast beautifully</Text>
              <Text style={[styles.heroBody, { fontFamily: Fonts.sans }]}>
                A professional radio companion crafted with calm motion, premium typography, and honest privacy.
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View entering={FadeInDown.delay(100).duration(600).springify()}>
          <View style={styles.quickActionsContainer}>
            {QUICK_ACTIONS.map((action, index) => (
              <Pressable
                key={action.id}
                onPress={() => router.push(action.route as any)}
                style={({ pressed }) => [
                  styles.quickActionCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    transform: [{ scale: pressed ? 0.95 : 1 }],
                  },
                ]}>
                <View style={[styles.qaIconWrap, { backgroundColor: colorScheme === 'dark' ? LimePalette.slate : LimePalette.mist }]}>
                  <Ionicons name={action.icon} size={24} color={LimePalette.limeDeep} />
                </View>
                <Text style={[styles.qaTitle, { color: colors.text, fontFamily: Fonts.sansMedium }]}>{action.title}</Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>

        {/* Featured Services */}
        <Animated.View entering={FadeInDown.delay(200).duration(600).springify()}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: Fonts.display }]}>Expertise</Text>
            <Pressable onPress={() => router.push('/(main)/(tabs)/order')}>
              <Text style={[styles.sectionLink, { color: colors.tint, fontFamily: Fonts.sansMedium }]}>View all</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
            decelerationRate="fast"
            snapToInterval={serviceCardWidth + 16}>
            {SERVICE_CATEGORIES.map((c, i) => (
                <Animated.View key={c.id} entering={FadeInRight.delay(200 + i * 100).springify()}>
                  <Pressable
                    onPress={() => router.push('/(main)/(tabs)/order')}
                    style={[
                      styles.serviceCard,
                      { borderColor: colors.border, backgroundColor: colors.surface, width: serviceCardWidth },
                    ]}>
                    <Image source={HOME_EXPERTISE_CATEGORY_IMAGES[c.id]} style={styles.serviceImg} contentFit="cover" />
                    <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.serviceGrad} />
                    <View style={styles.serviceTextWrap}>
                      <Text style={[styles.serviceTitle, { fontFamily: Fonts.sansBold }]}>{c.title}</Text>
                      <Text style={[styles.serviceSub, { fontFamily: Fonts.sans }]}>{c.subtitle}</Text>
                    </View>
                  </Pressable>
                </Animated.View>
              ))}
          </ScrollView>
        </Animated.View>

        {/* Featured Blogs */}
        <Animated.View entering={FadeInDown.delay(300).duration(600).springify()}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: Fonts.display }]}>Field Notes</Text>
            <Pressable onPress={() => router.push('/(main)/(tabs)/blog')}>
              <Text style={[styles.sectionLink, { color: colors.tint, fontFamily: Fonts.sansMedium }]}>Read more</Text>
            </Pressable>
          </View>
          <View style={styles.blogGrid}>
            {BLOG_POSTS.slice(0, 2).map((post, i) => (
              <Pressable
                key={post.id}
                onPress={() => router.push(`/(main)/(tabs)/blog/${post.id}`)}
                style={({ pressed }) => [
                  styles.blogCard,
                  { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.9 : 1 },
                ]}>
                <Image source={post.image} style={styles.blogImg} contentFit="cover" />
                <View style={styles.blogContent}>
                  <Text style={[styles.blogDate, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>{post.date}</Text>
                  <Text style={[styles.blogTitle, { color: colors.text, fontFamily: Fonts.sansBold }]} numberOfLines={2}>
                    {post.title}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </Animated.View>

        {/* Quote */}
        <Animated.View entering={FadeInDown.delay(380).duration(650).springify()} style={styles.quoteSection}>
          <View
            style={[
              styles.quoteCard,
              {
                borderColor: colors.border,
                backgroundColor: colorScheme === 'dark' ? 'rgba(20,83,45,0.22)' : 'rgba(190,242,100,0.14)',
              },
            ]}>
            <LinearGradient
              colors={
                colorScheme === 'dark'
                  ? ['rgba(20,83,45,0.5)', 'rgba(12,15,14,0.92)']
                  : ['rgba(255,255,255,0.95)', 'rgba(232,245,233,0.65)']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.quoteAccent} />
            <Text style={[styles.quoteKicker, { color: LimePalette.limeDeep, fontFamily: Fonts.sansMedium }]}>
              {HOME_QUOTE.kicker}
            </Text>
            <Text style={[styles.quoteMark, { color: `${LimePalette.forest}28` }]} pointerEvents="none">
              “
            </Text>
            <Text style={[styles.quoteBody, { color: colors.text, fontFamily: Fonts.display }]}>{HOME_QUOTE.body}</Text>
            <View style={[styles.quoteRule, { backgroundColor: colors.border }]} />
            <Text style={[styles.quoteRole, { color: colors.textSecondary, fontFamily: Fonts.sansMedium }]}>
              {HOME_QUOTE.role}
            </Text>
            <Text style={[styles.quoteAttr, { color: colors.text, fontFamily: Fonts.sansBold }]}>{HOME_QUOTE.attribution}</Text>
          </View>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingBottom: 48 },
  heroWrap: {
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 28,
    overflow: 'hidden',
    elevation: 8,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.25,
    shadowRadius: 32,
  },
  heroImg: { ...StyleSheet.absoluteFillObject },
  livePill: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FB7185' },
  liveText: { color: '#fff', fontSize: 12, letterSpacing: 0.8 },
  heroInner: { flex: 1, padding: 22, justifyContent: 'flex-end', gap: 14 },
  heroTitle: { color: '#fff', fontSize: 32, letterSpacing: -0.8, lineHeight: 36 },
  heroBody: { color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 22 },
  
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 24,
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 8,
    elevation: 2,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  qaIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qaTitle: { fontSize: 12 },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: 20,
    marginTop: 36,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 24, letterSpacing: -0.4 },
  sectionLink: { fontSize: 14 },
  
  horizontalScroll: { paddingHorizontal: 16, gap: 16 },
  serviceCard: {
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
  },
  serviceImg: { ...StyleSheet.absoluteFillObject },
  serviceGrad: { ...StyleSheet.absoluteFillObject, top: '40%' },
  serviceTextWrap: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20 },
  serviceTitle: { color: '#fff', fontSize: 18, marginBottom: 4 },
  serviceSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },

  blogGrid: { paddingHorizontal: 16, gap: 16 },
  blogCard: {
    flexDirection: 'row',
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    height: 110,
  },
  blogImg: { width: 110, height: '100%' },
  blogContent: { flex: 1, padding: 16, justifyContent: 'center' },
  blogDate: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 },
  blogTitle: { fontSize: 16, lineHeight: 22 },

  quoteSection: { paddingHorizontal: 16, marginTop: 32, marginBottom: 8 },
  quoteCard: {
    borderRadius: 26,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 24,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#14532D',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
  },
  quoteAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: LimePalette.lime,
    borderTopLeftRadius: 26,
    borderBottomLeftRadius: 26,
  },
  quoteKicker: { fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 },
  quoteMark: {
    position: 'absolute',
    right: 8,
    top: 4,
    fontSize: 78,
    lineHeight: 84,
    fontFamily: Fonts.displayBold,
  },
  quoteBody: {
    fontSize: 21,
    lineHeight: 30,
    letterSpacing: -0.4,
    marginTop: 4,
    marginRight: 8,
    zIndex: 1,
  },
  quoteRule: { height: StyleSheet.hairlineWidth, marginTop: 20, marginBottom: 12, opacity: 0.85 },
  quoteRole: { fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 4 },
  quoteAttr: { fontSize: 15, letterSpacing: 0.3 },
});
